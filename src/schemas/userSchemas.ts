import { string } from "yup";


export const userSchemasData = {
  name: string().min(2).max(30),
  about: string().min(2).max(200),
  avatar: string(),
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