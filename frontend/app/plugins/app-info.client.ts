import axios from "axios";
import type { AppInfo } from "~/lib/api/types/admin";

export default defineNuxtPlugin({
  async setup() {
    const data = useBootData().appInfo ?? (await axios.get<AppInfo>("/api/app/about")).data;

    return {
      provide: {
        appInfo: data,
      },
    };
  },
});
