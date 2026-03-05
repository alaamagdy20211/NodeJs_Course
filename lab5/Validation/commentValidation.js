import Joi from "joi" ;

const commentValidation = Joi.object({
  content: Joi.string().min(1).max(500).required().messages({
    "string.empty": "Content is required",
    "string.min": "Content must not be empty",
    "string.max": "Content must not exceed 500 characters",
  })
});

export default commentValidation;