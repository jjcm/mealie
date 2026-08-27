import { cs as $vuetify } from "vuetify/locale";

export default defineI18nLocale(async () => {
  const { default: csCZ } = await import("../messages/cs-CZ.json");
  return {
    ...csCZ,
    $vuetify,
  };
});
