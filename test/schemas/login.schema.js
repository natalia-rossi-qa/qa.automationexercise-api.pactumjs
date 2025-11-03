import Joi from 'joi';

/**
 * Login Schema for Contract Testing
 */

// Schema for successful login response
export const loginSuccessSchema = Joi.object({
    message: Joi.string().required().valid('Login realizado com sucesso'),
    authorization: Joi.string().required()
}).unknown(false);

// Schema for login failure
export const loginFailureSchema = Joi.object({
    message: Joi.string().required()
}).unknown(false);