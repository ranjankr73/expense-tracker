import jwt from 'jsonwebtoken';

const generateAccessToken = (email) => {
    try {
        const token = jwt.sign({ user: email }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: 60*60*1000 });
        return token;
    } catch (error) {
        console.error(error);
    }
}

const generateRefreshToken = (email) => {
    try {
        const token = jwt.sign({ user: email }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: 24*60*60*1000 });
        return token;
    } catch (error) {
        console.error(error);
    }
}

export { generateAccessToken, generateRefreshToken };