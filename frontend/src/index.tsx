import {provideChoices} from "./choices";
import { createRoot } from "react-dom/client";
import { assertHost, modelCapabilities, type ModelWorkArea, type MountedPraxisModelModule, type PraxisModelHost } from "./contracts";
import { ModelManagementPage } from "./ModelManagementPage";
import styles from "./styles.css?inline";

const styleMarker = "praxis-llm-gateway-module-v0.2.21";
let mountCount = 0;
type Mount = (container: HTMLElement, host: PraxisModelHost) => MountedPraxisModelModule;
type SourceModuleRegistration = { provideChoices: typeof provideChoices; moduleKey: string; ownerService: string; version: string; exports: Record<string, Mount> };

declare global {
  interface Window {
    __PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__?: { register(value: SourceModuleRegistration): void };
  }
}

function mount(container: HTMLElement, host: PraxisModelHost, area: ModelWorkArea): MountedPraxisModelModule {
  if (!(container instanceof HTMLElement)) throw new TypeError("Praxis Model mount container is invalid");
  assertHost(host);
  if (!host.hasCapability(modelCapabilities[area])) throw new TypeError("Praxis Model capability is missing");
  ensureStyles();
  mountCount += 1;
  const root = createRoot(container);
  root.render(<ModelManagementPage host={host} area={area} />);
  let mounted = true;
  return {
    unmount() {
      if (!mounted) return;
      mounted = false;
      root.unmount();
      mountCount -= 1;
      if (mountCount === 0) document.querySelector(`style[data-praxis-module="${styleMarker}"]`)?.remove();
    },
  };
}

export function mountPraxisModelCatalogModule(container: HTMLElement, host: PraxisModelHost): MountedPraxisModelModule { return mount(container, host, "catalog"); }
export function mountPraxisModelConnectionsModule(container: HTMLElement, host: PraxisModelHost): MountedPraxisModelModule { return mount(container, host, "connections"); }
export function mountPraxisModelPricingModule(container: HTMLElement, host: PraxisModelHost): MountedPraxisModelModule { return mount(container, host, "pricing"); }
export function mountPraxisModelRoutesModule(container: HTMLElement, host: PraxisModelHost): MountedPraxisModelModule { return mount(container, host, "routes"); }

function ensureStyles() {
  if (document.querySelector(`style[data-praxis-module="${styleMarker}"]`)) return;
  const element = document.createElement("style");
  element.dataset.praxisModule = styleMarker;
  element.textContent = styles;
  document.head.append(element);
}

window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__?.register({ provideChoices,
  moduleKey: "praxis-llm-gateway",
  ownerService: "praxis-llm-gateway",
  version: "0.2.21",
  exports: {
    mountPraxisModelCatalogModule,
    mountPraxisModelConnectionsModule,
    mountPraxisModelPricingModule,
    mountPraxisModelRoutesModule,
  },
});

export type { MountedPraxisModelModule, PraxisModelHost } from "./contracts";
