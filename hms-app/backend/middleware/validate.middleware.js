
const validator = (schema, source) => {
    return(req, res, next) => {
        const { error, value } = schema.validate(req[source], {
            abortEarly:false
        });

        if(error){
            return res.status(400).json({
                message:"Validation Failed",
                errors:error.details.map( detail => detail.message )
            })
        }

        req.validated = req.validated || {};
        req.validated[source] = value;
        next();
    };
}

module.exports = validator;
