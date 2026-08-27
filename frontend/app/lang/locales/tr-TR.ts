import { tr as $vuetify } from "vuetify/locale";

export default defineI18nLocale(async () => {
  const { default: trTR } = await import("../messages/tr-TR.json");
  return {
    ...trTR,
    $vuetify,
  };
});
