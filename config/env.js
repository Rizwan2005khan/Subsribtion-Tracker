import { config } from "dotenv";
const nodeEnv = process.env.NODE_ENV || "development";

config({ 
    path: `.env.${nodeEnv}.local`
});

export const { 
    PORT, 
    NODE_ENV,
    DB_URI,
    JWT_SECRET,
    JWT_EXPIRES_IN,
    ARCJET_ENV,
    ARCJET_KEY,
    QSTASH_URL,
    QSTASH_TOKEN,
    EMAIL_PASSWORD,
} = process.env;