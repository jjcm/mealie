// File was already correctly named
import { en as $vuetify } from "vuetify/locale";

export default defineI18nLocale(async () => {
  const { default: enUS } = await import("../messages/en-US.json");
  return {
    ...enUS,
    $vuetify,
  };
});
