import { NextFunction, Request, Response } from 'express';
import * as yup from 'yup';
import ApiError from 'src/core/errors/ApiError';

type ValidationSchemasType =
  | yup.StringSchema
  | yup.NumberSchema
  | yup.BooleanSchema;

type SchemaItemType = Record<string, ValidationSchemasType>;

export type SchemaShape = {
  params?: SchemaItemType;
  body?: SchemaItemType;
  query?: SchemaItemType;
};

export const validateRequestBody = (schema: SchemaShape) => async (
  req: Request<object>,
  res: Response<unknown>,
  next: NextFunction,
) => {
  try {
    const customSchema: yup.ObjectShape = {};

    Object.entries(schema).forEach(([key, value]) => {
      if (value) {
        customSchema[key] = yup
          .object()
          .shape(value as SchemaItemType)
          .noUnknown(true, 'Unknown fields were passed in the request');
      }
    });

    const shapeTemplate = yup.object().shape(customSchema);

    await shapeTemplate.validate(
      req,

      { abortEarly: false, strict: false, stripUnknown: false },
    );

    next();
  } catch (err) {
    const yupErr = err as yup.ValidationError;

    const error = ApiError.badRequest(yupErr.errors.join('/'));
    next(error);
  }
};
