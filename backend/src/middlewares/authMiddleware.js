import jwt from "jsonwebtoken";
async function authMiddleware(req,res,next) {
    // Implementation for authentication middleware
    const token = req.cookies?.token;
    // Check if token is present in the request
    if (!token) {
        return res.status(404).send({success:false, message:"Token is missing"});
    }
    // Decode the token and verify its validity
    const userPayload = jwt.verify(token, process.env.JWT_SECRET);
    if (!userPayload) {
        return res.status(400).send({success:false, message:"Token is invalid"});
    }

    // store the user payload in the request object for further use in the route handlers
    req.user = userPayload;
    next();
}

export default authMiddleware;