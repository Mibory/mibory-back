import express, { Router, type Request, type Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { Exercise, UserState, TrainingDay } from './models.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const apiRouter = Router();

const seedUserState = async () => {
    const count = await UserState.countDocuments();
    if (count === 0) {
        await UserState.insertMany([
            { name: 'Misiek' },
            { name: 'Debi' },
        ])
    }
};

if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI).then(() => {
        seedUserState();
    })
} else {
    throw Error("MONGO_URI not existing in env");
}

apiRouter.get(
    '/exercises',
    async (req: Request, res: Response) => {
        const exercises = await Exercise.find();
        res.json(exercises);
    }
)

apiRouter.get(
    '/training-days',
    async (req: Request, res: Response) => {
        let usrParam = req.query.usr;
        if (!usrParam) {
            return res.status(400).json({ message: "No usr param in request" });
        }
        const userState = await UserState.findOne({ name: usrParam.toString().toLowerCase() });
        if (!userState) {
            return res.status(404).json({ message: "No user with given name" });
        }
        const trainingDays = await TrainingDay.find({ user: userState._id })
            .populate('user')
            .populate('exercises');
        res.json(trainingDays);
    }
)

app.use('/api', apiRouter);

app.listen(3000, () => console.log('Server runs on port 3000'));
