import type { AppInfo, AppStartupInfo, AppTheme } from "~/lib/api/types/admin";

/**
 * Boot-critical API payloads the server may inline into the HTML document
 * (see `mealie/routes/spa`). Reading them here lets first render skip the
 * corresponding API round trips; consumers must fall back to fetching when
 * a payload is absent.
 */
export interface MealieBootData {
  appInfo?: AppInfo;
  theme?: AppTheme;
  startupInfo?: AppStartupInfo;
}

export function useBootData(): MealieBootData {
  if (import.meta.client) {
    return (window as Window & { __MEALIE_BOOT__?: MealieBootData }).__MEALIE_BOOT__ ?? {};
  }
  return {};
}
