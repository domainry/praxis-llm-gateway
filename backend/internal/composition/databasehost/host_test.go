package databasehost

import (
	"os"
	"path/filepath"
	"testing"

	mysqldriver "github.com/go-sql-driver/mysql"
)

func TestConfigFromEnvironmentUsesOnlyPraxisGatewayVariables(t *testing.T) {
	t.Setenv("DATABASE_DRIVER", "")
	t.Setenv("APP_DB_PATH", "")
	t.Setenv("DATABASE_DSN", "")
	t.Setenv("DATABASE_SCHEMA", "")
	if _, err := ConfigFromEnvironment(); err == nil {
		t.Fatal("runtime accepted a missing DATABASE_DSN")
	}

	t.Setenv("DATABASE_DSN", "postgres://app@db.example/praxis")
	config, err := ConfigFromEnvironment()
	if err != nil || config.Driver != "postgres" || config.Schema != "public" || config.SQLitePath != "" {
		t.Fatalf("runtime did not select the PostgreSQL host: %v", err)
	}

	for _, driver := range []string{"sqlite", "mysql", "tidb"} {
		t.Setenv("DATABASE_DRIVER", driver)
		if _, err := ConfigFromEnvironment(); err == nil {
			t.Fatalf("runtime accepted alternate driver %s", driver)
		}
	}

	t.Setenv("DATABASE_DRIVER", "postgres")
	t.Setenv("APP_DB_PATH", "data/legacy.db")
	if _, err := ConfigFromEnvironment(); err == nil {
		t.Fatal("runtime accepted a legacy database file path")
	}
}

func TestOpenSQLiteUsesOnePrivateDatabase(t *testing.T) {
	path := filepath.Join(t.TempDir(), "gateway.db")
	host, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: path})
	if err != nil {
		t.Fatal(err)
	}
	defer host.Close()
	information, err := os.Lstat(path)
	if err != nil || information.Mode().Perm() != 0o600 || host.Database() == nil || host.Driver() != "sqlite" || host.FilePath() != path {
		t.Fatalf("host=%+v mode=%v error=%v", host, information.Mode().Perm(), err)
	}
}

func TestOpenRejectsSQLiteSymlinkAndBroadPermissions(t *testing.T) {
	directory := t.TempDir()
	target := filepath.Join(directory, "target.db")
	if err := os.WriteFile(target, nil, 0o600); err != nil {
		t.Fatal(err)
	}
	link := filepath.Join(directory, "link.db")
	if err := os.Symlink(target, link); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: link}); err == nil {
		t.Fatal("SQLite symlink was accepted")
	}
	if err := os.Chmod(target, 0o640); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: target}); err == nil {
		t.Fatal("broad SQLite permissions were accepted")
	}
}

func TestConnectionProfilesCoverPostgresMySQLAndTiDBWithoutLeakingDSN(t *testing.T) {
	fixtures := []struct {
		driver       string
		rendererName string
		sqlDriver    string
	}{
		{driver: "postgres", rendererName: "postgres", sqlDriver: "pgx"},
		{driver: "mysql", rendererName: "mysql", sqlDriver: "mysql"},
		{driver: "tidb", rendererName: "mysql", sqlDriver: "mysql"},
	}
	for _, fixture := range fixtures {
		t.Run(fixture.driver, func(t *testing.T) {
			secretDSN := "secret:do-not-leak@tcp(database:3306)/secret"
			if fixture.driver == "postgres" {
				secretDSN = "postgres://secret:do-not-leak@database/secret"
			}
			profile, renderer, driver, dsn, path, err := resolveConnection(Config{Driver: fixture.driver, DSN: secretDSN, Schema: map[bool]string{true: "public"}[fixture.driver == "postgres"]})
			expectedDSN := secretDSN
			if fixture.driver == "tidb" {
				expectedDSN, err = tiDBDSN(secretDSN)
				if err != nil {
					t.Fatal(err)
				}
			}
			if err != nil || profile == nil || renderer != fixture.rendererName || driver != fixture.sqlDriver || dsn != expectedDSN || path != "" {
				t.Fatalf("profile=%T renderer=%q driver=%q path=%q error=%v", profile, renderer, driver, path, err)
			}
			if fixture.driver == "tidb" {
				if _, ok := profile.(tidbProfile); !ok {
					t.Fatalf("TiDB profile=%T", profile)
				}
			}
		})
	}
}

func TestTiDBConnectionRejectsIsolationBypassAndForcesPessimisticMode(t *testing.T) {
	dsn, err := tiDBDSN("user:secret@tcp(database:4000)/gateway?tidb_txn_mode=%27optimistic%27")
	if err != nil {
		t.Fatal(err)
	}
	parsed, err := mysqldriver.ParseDSN(dsn)
	if err != nil {
		t.Fatal(err)
	}
	if parsed.Params["tidb_txn_mode"] != "'pessimistic'" {
		t.Fatalf("TiDB transaction mode=%q", parsed.Params["tidb_txn_mode"])
	}
	if _, err := tiDBDSN("user:secret@tcp(database:4000)/gateway?tidb_skip_isolation_level_check=1"); err == nil {
		t.Fatal("TiDB accepted disabled isolation checks")
	}
}

func TestOpenRejectsSQLiteHardLink(t *testing.T) {
	directory := t.TempDir()
	path := filepath.Join(directory, "gateway.db")
	if err := os.WriteFile(path, nil, 0o600); err != nil {
		t.Fatal(err)
	}
	link := filepath.Join(directory, "gateway-hard-link.db")
	if err := os.Link(path, link); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: path}); err == nil {
		t.Fatal("SQLite hard link was accepted")
	}
}
