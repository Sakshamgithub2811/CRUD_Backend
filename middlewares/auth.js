const jwt = require("jsonwebtoken");

function auth(req,res,next){
    console.log("inside auth function");
    const token = req.cookies.Token;

    console.log("token",token);
    if(!token){
        return res.status(401).json({
            message:"Unauthorised"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        console.log("decoded token",decoded);
        req.user = decoded;
        return next();
    }
    catch(err){
        return res.status(401).json({
            message:"Unauthorised"
        })
    }
}

module.exports = auth;