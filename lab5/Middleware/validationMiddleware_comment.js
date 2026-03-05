import commentValidation from "../Validation/commentValidation.js";

const validationMiddelware_comment = (req,res,next) => {        
    const validationResult = commentValidation.validate(req.body)
    if(validationResult.error){
        return res.status(422).json({message: validationResult.error.details[0].message})
    }
    next();
}
export default validationMiddelware_comment
