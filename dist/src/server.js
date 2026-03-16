import express, { Router } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { Exercise, UserState, TrainingDay } from './models.js';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const apiRouter = Router();
if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI);
}
else {
    throw Error("MONGO_URI not existing in env");
}
apiRouter.get('/exercises', async (req, res) => {
    const exercises = await Exercise.find();
    res.json(exercises);
});
app.use('/api', apiRouter);
app.listen(3000, () => console.log('Server runs on port 3000'));
//# sourceMappingURL=server.js.map