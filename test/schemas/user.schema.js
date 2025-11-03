import Joi from 'joi';

/**
 * User Schema for Contract Testing
 */

// Schema for successful user creation response
export const userCreationSuccessSchema = Joi.object({
    message: Joi.string().required().valid('Cadastro realizado com sucesso'),
    _id: Joi.string().required()
}).unknown(false);

// Schema for user object
export const userSchema = Joi.object({
    nome: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
    administrador: Joi.string().required().valid('true', 'false'),
    _id: Joi.string().required()
}).unknown(false);

// Schema for GET /usuarios response
export const usersListSchema = Joi.object({
    quantidade: Joi.number().required(),
    usuarios: Joi.array().items(userSchema).required()
}).unknown(false);

// Schema for GET /usuarios/{_id} response
export const userByIdSchema = userSchema;

// Schema for user update success
export const userUpdateSuccessSchema = Joi.object({
    message: Joi.string().required().valid('Registro alterado com sucesso')
}).unknown(false);

// Schema for user deletion success
export const userDeletionSuccessSchema = Joi.object({
    message: Joi.string().required()
}).unknown(false);

// Schema for validation errors
export const validationErrorSchema = Joi.object({
    email: Joi.string().optional(),
    nome: Joi.string().optional(),
    password: Joi.string().optional(),
    administrador: Joi.string().optional()
}).unknown(true);

// Schema for duplicate email error
export const duplicateEmailSchema = Joi.object({
    message: Joi.string().required().valid('Este email já está sendo usado')
}).unknown(false);