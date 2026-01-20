import { loadEnvFile } from "node:process";
loadEnvFile(".env");
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  APP_PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.string().nonempty(),
  ADMIN_PASSWORD: z.string().nonempty(),
  ADMIN_LOGIN: z.string().nonempty(),
  ACCESS_TOKEN_SECRET: z.string().nonempty(),
  REFRESH_TOKEN_SECRET: z.string().nonempty(),
  ACCESS_TOKEN_EXPIRATION: z.coerce.number().nullable().default(360),
  REFRESH_TOKEN_EXPIRATION: z.coerce.number().nullable().default(600),
});

export default envSchema.parse(process.env);
