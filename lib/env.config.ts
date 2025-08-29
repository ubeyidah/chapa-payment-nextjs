import { defineEnv } from "nviron";

export const env = defineEnv({
  CHAPA_PUBLIC_KEY: { required: true },
  CHAPA_SECRET_KEY: { required: true },
  CHAPA_CALLBACK_URL: { required: true },
  CHAPA_RETURN_URL: { required: true },
});
