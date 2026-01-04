/* eslint-disable import/prefer-default-export */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-console */
import dotenv from 'dotenv';
import { normalize } from 'path';

import type { StringValue } from 'ms';

const defaultEnv = dotenv.config({
  path: normalize(`${__dirname}/../default.env`),
}).parsed;

const currentEnv = dotenv.config({
  path: normalize(`${__dirname}/../.env`),
}).parsed;

if (!Object.keys(currentEnv as Record<string, string>).length) {
  console.error('You don\'t have .env file');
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
    BCRYPT_SALT_ROUNDS: number;
    SERVER_ACCESS_TOKEN_EXPIRES: string;
    SERVER_REFRESH_TOKEN_EXPIRES: string;
    TOKEN_SECRET: string;
    REFRESH_TOKEN_SECRET: string;
  };

const joinedEnv = {
  ...defaultEnv,
  ...currentEnv,
} as unknown as ConfigType;

export const configEnv = {
  SERVER_PORT: String(joinedEnv.SERVER_PORT),
  SERVER_DATADASE_URL: String(joinedEnv.SERVER_DATADASE_URL),
  BCRYPT_SALT_ROUNDS: Number(joinedEnv.BCRYPT_SALT_ROUNDS),
  SERVER_ACCESS_TOKEN_EXPIRES: joinedEnv.SERVER_ACCESS_TOKEN_EXPIRES as StringValue,
  SERVER_REFRESH_TOKEN_EXPIRES: joinedEnv.SERVER_REFRESH_TOKEN_EXPIRES as StringValue,
  TOKEN_SECRET: String(joinedEnv.TOKEN_SECRET),
  REFRESH_TOKEN_SECRET: String(joinedEnv.REFRESH_TOKEN_SECRET),

};
