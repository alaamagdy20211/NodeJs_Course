import Joi from "joi" ;

const userValidation = Joi.object({
    name: Joi.string().min(3).max(30).required().messages({
        "string.min": "Name must be at least 3 characters",
        "string.max": "Name must be at most 30 characters",
        "string:empty": "Name is required"
    }) ,
    email: Joi.string().email().required().messages({
        "string.email": "Email must be a valid email address",
        "string.empty": "Email is required"
    }) ,
    password: Joi.string().required().pattern(new RegExp('^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).{8,16}$')).messages({
        "string.empty": "Password is required"  ,
        "string.pattern.base": "Password must be 8-16 characters and include at least one uppercase letter, one lowercase letter, and one number"
    }) ,
    age: Joi.number().min(20).max(100).messages({
        "number.min": "Age must be at least 20",    
        "number.max": "Age must be at most 100" ,
    })

})
export default userValidation