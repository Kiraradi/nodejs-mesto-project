import bcrypt from 'bcrypt';
import { configEnv } from 'src/configEnv';

const hashPassword = async (password: string) => {
  if (!password) {
    throw new Error('Password is required');
  }

  const hashedPassword = await bcrypt.hash(password, configEnv.BCRYPT_SALT_ROUNDS);
  return hashedPassword;
};

export default hashPassword;
