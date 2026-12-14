import jwt from 'jsonwebtoken';
import { User } from '../model/User.js';

const protect = async (req, res, next) => {
    try {
        const auth = req.headers.authorization
        if (!auth || !auth.startsWith("Bearer")) {
            return res.status(401).json({ message: "You are not authorized" })
        }
        const token = auth.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "You are not authorized" })
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decode.id);
        if (!user) {
            return res.status(401).json({ message: "You are not authorized" })
        }

        req.user = user;
        next();

    } catch (err) {
        return res.status(401).json({ message: err.message });
    }
}
export default protect;