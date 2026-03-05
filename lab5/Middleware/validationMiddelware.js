import userValidation from "../Validation/userValidation.js";

const validationMiddelware = (req,res,next) => {        
    const validationResult = userValidation.validate(req.body)
    if(validationResult.error){
        return res.status(422).json({message: validationResult.error.details[0].message})
    }
    next();
}
export default validationMiddelware
