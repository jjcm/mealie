import { fr as $vuetify } from "vuetify/locale";

export default defineI18nLocale(async () => {
  const { default: frBE } = await import("../messages/fr-BE.json");
  return {
    ...frBE,
    $vuetify,
  };
});
