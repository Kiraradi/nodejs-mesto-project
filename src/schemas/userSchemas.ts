import { string } from 'yup';

// eslint-disable-next-line no-useless-escape
const avatarRegex = /^https?:\/\/(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/[0-9a-zA-Z\-._~:/?#\[\]@!$&'()*+,;=]*)?#?$/;

export const userSchemasData = {
  name: string().min(2).max(30),
  about: string().min(2).max(200),
  avatar: string()
    .matches(avatarRegex, 'Invalid avatar URL'),
  email: string().email(),
  password: string().min(2),
};

export const editSchema = {
  body: {
    name: userSchemasData.name,
    about: userSchemasData.about,
    avatar: userSchemasData.avatar,

  },
};

export const createSchema = {
  body: {
    name: userSchemasData.name.required(),
    about: userSchemasData.about.required(),
    avatar: userSchemasData.avatar.required(),
    email: userSchemasData.email.required(),
    password: userSchemasData.password.required(),

  },
};

export const getUserByIdSchema = {
  params: {
    userId: string().required(),
  },
};

export const editUserAvatarSchema = {
  body: {
    avatar: userSchemasData.avatar.required(),
  },
};

export const loginSchema = {
  body: {
    email: userSchemasData.email.required(),
    password: userSchemasData.password.required(),
  },
};
