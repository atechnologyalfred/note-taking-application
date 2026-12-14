import { register, login } from "../controllers/auth.controller.js";
import { Router } from 'express';
const authRouter = Router();
authRouter.post("/auth/register", register);
authRouter.post("/auth/login", login);
export default authRouter;