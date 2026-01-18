import Joi from "joi";

const login_Validation = Joi.object({
  usernameOrEmail: Joi.string().min(3).max(100).required(),
  password: Joi.string().min(3).max(100).required(),
});

export { login_Validation };
