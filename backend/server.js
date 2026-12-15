
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import noteRouter from './routes/note.route.js';
import authRouter from './routes/auth.route.js';
import { connectDB } from './config/db.js';
import ratelimiter from './middleware/rateLimiter.js';
import messageRouter from './routes/message.route.js';
import swaggerUi from 'swagger-ui-express';
import openapiSpecification from './swagger.js';
dotenv.config();
const { PORT } = process.env ?? 3000
const { FRONTEND_URL } = process.env;
const app = express();
app.use(express.json());
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));

app.get('/', (req, res) => {
    res.redirect('/docs');
});
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiSpecification));
app.get('/openapi.json', (req, res) => {
    res.json(openapiSpecification);
});

app.get("/test", (req, res) => {
    return res.json({ message: "Testing ..." })
})
app.use(ratelimiter);

app.use("/api/v1", authRouter)
app.use("/api/v1", noteRouter)
app.use("/api/v1", messageRouter)

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server is running... on port ${PORT}`))
}).catch((err) => {
    console.error("Server startup failed", err)
    process.exit(1);
})
