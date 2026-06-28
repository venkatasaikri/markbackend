const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().required().messages({
    'string.empty': 'Name is required'
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email',
    'string.empty': 'Email is required'
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'string.empty': 'Password is required'
  }),
  role: Joi.string().valid('member').messages({
    'any.only': 'Role must be member'
  })
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const bookSchema = Joi.object({
  title: Joi.string().required(),
  author: Joi.string().required(),
  isbn: Joi.string().required(),
  category: Joi.string().required(),
  quantity: Joi.number().integer().min(0).required(),
});

const bookUpdateSchema = Joi.object({
  title: Joi.string(),
  author: Joi.string(),
  isbn: Joi.string(),
  category: Joi.string(),
  quantity: Joi.number().integer().min(0),
  availableQuantity: Joi.number().integer().min(0)
}).min(1);

module.exports = {
  registerSchema,
  loginSchema,
  bookSchema,
  bookUpdateSchema
};
