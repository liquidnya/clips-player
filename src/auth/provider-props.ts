import type { DeviceFlowState } from "./state";
import type { SyncStore } from "./store";

interface DcfProviderProps {
  clientId: string;
  scopes?: string[];
  store?: SyncStore<DeviceFlowState>;
  storePrefix?: string;
  intents: string[];
}

export type { DcfProviderProps as default };
