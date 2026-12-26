
const validator = (schema, source) => {
    return(req, res, next) => {
        const { error } = schema.validate(req[source], {
            abourEarly:false
        });

        if(error){
            return res.status(400).json({
                message:"Validation Failed",
                errors:error.details.map( detail => detail.message )
            })
        }
        next();
    };
}

module.exports = validator;
