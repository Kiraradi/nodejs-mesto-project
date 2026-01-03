import { string } from "yup";


export const cardSchemasData = {
    name: string().min(2).max(30),
    link: string().min(2).max(200),
};

export const createSchema = {
    body: {
        name: cardSchemasData.name.required(),
        link: cardSchemasData.link.required(),
    },
};

export const getCardByIdSchema = {
    params: {
        cardId: string().required(),
    },
};