import jwt from 'jsonwebtoken';
export const auth = (req, res, next) => {
    const token = req.header('Authorization')?.split(' ')[1];
    if (!token) return res.status(400).json({ message: 'no token' });
    try {
        const decoded = jwt.verify(token, 'SECRET_KEY');
        req.user = decoded;
        next();
        console.log(token);
    } catch (e) {
        res.status(400).json({ message: 'invalid token' });
    }
};