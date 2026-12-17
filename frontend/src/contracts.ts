export const modelAudience = "praxis-llm-gateway" as const;

export type SupportedLocale = "en-US" | "zh-CN" | "ja-JP";
export type ModelWorkArea = "catalog" | "connections" | "pricing" | "routes";

export const modelCapabilities = {
  catalog: "model.catalog.read",
  connections: "model.connection.manage",
  pricing: "model.pricing.manage",
  routes: "model.route.manage",
} as const satisfies Record<ModelWorkArea, string>;

export interface BrokerRequest {
  audience: typeof modelAudience;
  path: string;
  errorPresentation?: "inline";
  init?: RequestInit;
}

export interface PraxisModelHost {
  availablePages?:string[];
  initialTab?:string|null;
  openModelPage?(path:string,tab?:string):void;
  modelSession?:string;
  choices?: Partial<Record<"members" | "roles" | "organizations" | "playgroundWorkspaces" | "modelSecrets" | "modelGrants", import("./choice").ChoiceSource>>;
  locale: string;
  hasCapability(capability: string): boolean;
  request(input: BrokerRequest): Promise<Response>;
  issueRouteGrant?(input: {
    secretId: string; connectionKey: string; connectionRevision: string; routeKey: string; routeRevision: string; requestId?: string;
  }): Promise<string>;
  provisionSecretGrant?(input: {
    name: string;
    kind: "provider_api_key" | "bearer_token" | "generic_credential";
    setupId?: string;
    savedSecretId?: string;
    onSecretCreated?: (secretId: string) => void;
    secretValue: string;
    purpose: "model_discovery";
    connectionKey: string;
    connectionRevision?: string;
    routeKey?: string;
    routeRevision?: string;
    expiresInSeconds?: number;
  }): Promise<{ secretId: string; grantId: string }>;
}

export interface MountedPraxisModelModule { unmount(): void }

export function assertHost(value: PraxisModelHost): void {
  if (!value || typeof value.locale !== "string" || typeof value.hasCapability !== "function" || typeof value.request !== "function") {
    throw new TypeError("Praxis Model host contract is invalid");
  }
}
