const HttpError = require("../error/http-error")

module.exports = (error, req, res, next) => {
    console.log(error instanceof HttpError);
    console.log(error.status);
    console.log(error);
    if(error){
        if(error instanceof HttpError){
          return  res.status(error.status).json({message: error.message})
        } else{
          return res.status(500).json({message: error.message}) 
        }
    }
    else{
        next()
    }    
}

