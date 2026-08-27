import { lt as $vuetify } from "vuetify/locale";

export default defineI18nLocale(async () => {
  const { default: ltLT } = await import("../messages/lt-LT.json");
  return {
    ...ltLT,
    $vuetify,
  };
});
