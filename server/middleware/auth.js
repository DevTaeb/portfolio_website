import dotenv from 'dotenv';
dotenv.config();
import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET;

function auth(req, res, next) {
    const currentTime = Date.now();
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'no token, please login' });
    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ error: 'no token' });
    try {
        const decoded_token = jwt.verify(token, SECRET);
        if(currentTime >= decoded_token.exp * 1000) return res.status(401).json({ error: 'expired token, please re-login' });
        req.user = decoded_token;
        next()
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token or expired token' })
    }
}

export default auth;