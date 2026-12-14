import { User } from "../model/User.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const register = async (req, res) => {
    const { firstname, lastname, email, password } = req.body;
    try {
        if (!firstname, !lastname, !email, !password) {
            return res.status(404).json({ message: "All field are required" })
        }
        const findUser = await User.findOne({ email });
        if (findUser) {
            return res.status(409).json({
                message: `${email} already exist`
            })
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ firstname, lastname, email, password: hashPassword });
        res.status(201).json({
            success: true,
            message: `${user.email} registered successfully`,
            data: user
        })

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Something went wrong" })
    }
}


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields required" })
        }
        const findUser = await User.findOne({ email });
        if (!findUser) {
            return res.status(404).json({ message: "User not found" });
        }
        const match = await bcrypt.compare(password, findUser.password);
        if (!match) {
            return res.status(403).json({ messagea: "Incorrect password" })
        }
        const token = jwt.sign({ id: findUser._id }, process.env.JWT_SECRET, { expiresIn: "1hr" });
        const editUser = findUser.toObject();
        const { password: _password, ...user } = editUser;
        res.status(200).json({
            sucess: true,
            message: "user login successfully",
            token: token,
            user: user
        })
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Something went wrong" });
    }
}