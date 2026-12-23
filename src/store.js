import { ApiClient } from "./api.js";
import { loadSettings, loadThemeMode, resolveTheme, systemDarkQuery } from "./settings.js";

export function makeApi(settings) {
  return new ApiClient({
    baseUrl: settings?.baseUrl || "",
    token: settings?.token || "",
  });
}

const themeMode = loadThemeMode();

export const state = {
  settings: loadSettings(),
  /** What the user picked: "system", "light" or "dark". */
  themeMode,
  /** What is on screen: "light" or "dark". */
  theme: resolveTheme(themeMode, Boolean(systemDarkQuery()?.matches)),
  api: null,
  catalog: [],
  catalogLoaded: false,
  degraded: false,
  loading: false,
  error: null,
  health: { status: "unknown", latency: null, checkedAt: null },
  route: { name: "apps", id: null },
  authError: "",
  ui: {
    listQuery: "",
    listFilter: "all",
    listAbi: "all",
    sort: "recent",
    vQuery: "",
    vFilter: "all",
    vAbi: "all",
  },
  modal: null,
  toast: null,
};

state.api = makeApi(state.settings);
