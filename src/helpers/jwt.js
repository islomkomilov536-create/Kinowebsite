import jwt from 'jsonwebtoken';
import { config } from 'dotenv';
config()

const secret =process.env.JWT_SECRET;
const expiredIn =process.env.JWT_EXPIRED_IN;

async function generateToken(payload){
    return jwt.sign(payload,process.env.JWT_SECRET),{
        expiredIn:process.env.JWT_EXPIRED_IN
    }
}
function verifyToken(token){
    return jwt.sign(token,process.env.JWT_EXPIRED_IN)
}
export{
    generateToken,
    verifyToken
}