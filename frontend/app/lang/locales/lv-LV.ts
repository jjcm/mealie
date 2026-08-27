import { lv as $vuetify } from "vuetify/locale";

export default defineI18nLocale(async () => {
  const { default: lvLV } = await import("../messages/lv-LV.json");
  return {
    ...lvLV,
    $vuetify,
  };
});
