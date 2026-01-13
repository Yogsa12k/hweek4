// Middleware for handling auth
const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config")

function adminMiddleware(req, res, next) {
    const token = req.headers.authorization; //bearer token
    const words = token.split(" ") // [ "bearer" , "token"]
    const jwttoken = words[1] // token
    const decoded = jwt.verify(jwttoken,JWT_SECRET);
        if(decoded.username){
            next()
        }
        else{
            res.status(403).json({
                "msg" : "You Are Not Authenticated"
            })
        }
}

module.exports = adminMiddleware;