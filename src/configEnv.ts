import dotenv from "dotenv";
import { normalize } from "path";


const defaultEnv = dotenv.config({
    path: normalize(__dirname + "/../default.env"),
  }).parsed;
  
  const currentEnv = dotenv.config({
    path: normalize(__dirname + "/../.env"),
  }).parsed;

  if (!Object.keys(currentEnv as Record<string, string>).length) {
    console.error(`You don't have .env file`);
    process.exit(1);
  }

  for (const key in defaultEnv) {
    if (!currentEnv?.[key]) {
      console.warn(
        `===> WARNING: Key ${key} is missing in the .env file or equals undefined!`,
      );
    }
  }

  type ConfigType = {
    SERVER_PORT: string;
    SERVER_DATADASE_URL: string;
  };

  const joinedEnv = {
    ...defaultEnv,
    ...currentEnv,
  } as unknown as ConfigType;

  export const configEnv = {
    SERVER_PORT: String(joinedEnv.SERVER_PORT),
    SERVER_DATADASE_URL: String(joinedEnv.SERVER_DATADASE_URL),
  }