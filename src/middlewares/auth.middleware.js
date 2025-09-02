import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';

const authorize = async (req, res, next) => {
    try {
        const { accessToken } = req.cookies;
        if(!accessToken){
            return res.status(401).json({
                success: false,
                message: "Access token is missing"
            });
        }

        const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
        if(!decoded){
            res.status(401).json({
                success: false,
                message: "Unauthorized access"
            });
        }

        const user = await User.findOne({ email: decoded.user });
        req.userId = user._id;

        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error while decoding token"
        });
    }
}

export default authorize;