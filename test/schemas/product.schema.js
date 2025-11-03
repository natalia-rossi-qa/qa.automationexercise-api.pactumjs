import Joi from 'joi';

/**
 * Product Schema for Contract Testing
 */

// Schema for successful product creation response
export const productCreationSuccessSchema = Joi.object({
    message: Joi.string().required().valid('Cadastro realizado com sucesso'),
    _id: Joi.string().required()
}).unknown(false);

// Schema for product object
export const productSchema = Joi.object({
    nome: Joi.string().required(),
    preco: Joi.number().required(),
    descricao: Joi.string().required(),
    quantidade: Joi.number().required(),
    _id: Joi.string().required()
}).unknown(false);

// Schema for GET /produtos response
export const productsListSchema = Joi.object({
    quantidade: Joi.number().required(),
    produtos: Joi.array().items(productSchema).required()
}).unknown(false);

// Schema for GET /produtos/{_id} response
export const productByIdSchema = productSchema;

// Schema for product update success
export const productUpdateSuccessSchema = Joi.object({
    message: Joi.string().required().valid('Registro alterado com sucesso')
}).unknown(false);

// Schema for product deletion success
export const productDeletionSuccessSchema = Joi.object({
    message: Joi.string().required()
}).unknown(false);

// Schema for validation errors
export const productValidationErrorSchema = Joi.object({
    nome: Joi.string().optional(),
    preco: Joi.string().optional(),
    descricao: Joi.string().optional(),
    quantidade: Joi.string().optional()
}).unknown(true);

// Schema for duplicate product error
export const duplicateProductSchema = Joi.object({
    message: Joi.string().required().valid('Já existe produto com esse nome')
}).unknown(false);