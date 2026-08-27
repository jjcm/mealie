import { ro as $vuetify } from "vuetify/locale";

export default defineI18nLocale(async () => {
  const { default: roRO } = await import("../messages/ro-RO.json");
  return {
    ...roRO,
    $vuetify,
  };
});
