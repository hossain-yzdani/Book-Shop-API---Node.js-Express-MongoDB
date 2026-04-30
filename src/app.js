import express from 'express';
import morgan from "morgan";
import userRoutes from './routes/userRouter.js';
import bookRouter from './routes/bookRouter.js';
import authorRouter from './routes/authorRouter.js';
import authRouter from './routes/authRouter.js';
import stream from "./utils/morganStream.js";

const app = express();
app.use(express.json());

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev", { stream }));
}

app.use('/api/users', userRoutes);
app.use('/api/books', bookRouter);
app.use('/api/athors', authorRouter);
app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
  res.send('API is running...');
});

export default app;