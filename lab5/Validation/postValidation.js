import Joi from "joi";

const postValidation = Joi.object({
    title: Joi.string().min(3).max(100).required().messages({
        "string.min": "Title must be at least 3 characters",
        "string.max": "Title must be at most 100 characters",
        "string.empty": "Title is required"
    }),

    content: Joi.string().min(5).max(200).required().messages({
        "string.min": "Content must be at least 5 characters",
        "string.max": "Content must be at most 200 characters",
        "string.empty": "Content is required"
    })
});

export default postValidation;