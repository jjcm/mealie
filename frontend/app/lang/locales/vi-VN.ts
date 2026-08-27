import { vi as $vuetify } from "vuetify/locale";

export default defineI18nLocale(async () => {
  const { default: viVN } = await import("../messages/vi-VN.json");
  return {
    ...viVN,
    $vuetify,
  };
});
