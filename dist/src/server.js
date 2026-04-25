import express, { Router } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { Exercise, UserState, TrainingDay, WorkoutSession } from './models.js';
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
        ]);
    }
};
if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI).then(() => {
        seedUserState();
    });
}
else {
    throw Error("MONGO_URI not existing in env");
}
// --- Helpers ---
async function resolveUser(name) {
    return UserState.findOne({ name: new RegExp(`^${name}$`, 'i') });
}
// --- Exercises (global) ---
apiRouter.get('/exercises', async (_req, res) => {
    const exercises = await Exercise.find().sort({ name: 1 });
    res.json(exercises);
});
apiRouter.post('/exercises', async (req, res) => {
    const { name, videoUrl } = req.body;
    if (!name || typeof name !== 'string') {
        return res.status(400).json({ message: "name is required" });
    }
    const exercise = await Exercise.create({ name: name.trim(), videoUrl });
    res.status(201).json(exercise);
});
// --- Training Days ---
apiRouter.get('/training-days', async (req, res) => {
    const usrParam = req.query.usr;
    if (!usrParam || typeof usrParam !== 'string') {
        return res.status(400).json({ message: "No usr param in request" });
    }
    const user = await resolveUser(usrParam);
    if (!user) {
        return res.status(404).json({ message: "No user with given name" });
    }
    const trainingDays = await TrainingDay.find({ user: user._id })
        .populate('user')
        .populate('exercises.exercise');
    res.json(trainingDays);
});
apiRouter.post('/training-days', async (req, res) => {
    const { usr, dayName } = req.body;
    if (!usr || typeof usr !== 'string') {
        return res.status(400).json({ message: "usr is required" });
    }
    const user = await resolveUser(usr);
    if (!user) {
        return res.status(404).json({ message: "No user with given name" });
    }
    const maxDay = await TrainingDay.findOne({ user: user._id }).sort({ dayNum: -1 });
    const dayNum = maxDay ? maxDay.dayNum + 1 : 1;
    const trainingDay = await TrainingDay.create({
        user: user._id,
        dayNum,
        dayName,
        exercises: [],
    });
    res.status(201).json(trainingDay);
});
apiRouter.post('/training-days/:id/exercises', async (req, res) => {
    const { exerciseId, sets, repsMin, repsMax, restSeconds } = req.body;
    if (!exerciseId) {
        return res.status(400).json({ message: "exerciseId is required" });
    }
    const trainingDay = await TrainingDay.findById(req.params.id);
    if (!trainingDay) {
        return res.status(404).json({ message: "Training day not found" });
    }
    trainingDay.exercises.push({
        exercise: exerciseId,
        sets: sets ?? 3,
        repsMin: repsMin ?? 8,
        repsMax: repsMax ?? undefined,
        restSeconds: restSeconds ?? 90,
    });
    await trainingDay.save();
    await trainingDay.populate('exercises.exercise');
    res.status(201).json(trainingDay);
});
apiRouter.put('/training-days/:id/exercises/:exerciseId', async (req, res) => {
    const { sets, repsMin, repsMax, restSeconds } = req.body;
    const trainingDay = await TrainingDay.findById(req.params.id);
    if (!trainingDay) {
        return res.status(404).json({ message: "Training day not found" });
    }
    const entry = trainingDay.exercises.find(e => e.exercise.toString() === req.params.exerciseId);
    if (!entry) {
        return res.status(404).json({ message: "Exercise not found in this day" });
    }
    if (sets !== undefined)
        entry.sets = sets;
    if (repsMin !== undefined)
        entry.repsMin = repsMin;
    if (repsMax !== undefined)
        entry.repsMax = repsMax;
    if (restSeconds !== undefined)
        entry.restSeconds = restSeconds;
    await trainingDay.save();
    await trainingDay.populate('exercises.exercise');
    res.json(trainingDay);
});
apiRouter.delete('/training-days/:id/exercises/:exerciseId', async (req, res) => {
    const trainingDay = await TrainingDay.findById(req.params.id);
    if (!trainingDay) {
        return res.status(404).json({ message: "Training day not found" });
    }
    trainingDay.exercises = trainingDay.exercises.filter(e => e.exercise.toString() !== req.params.exerciseId);
    await trainingDay.save();
    res.json(trainingDay);
});
// --- Workout Sessions ---
apiRouter.post('/workout-sessions', async (req, res) => {
    const { usr, trainingDayId } = req.body;
    if (!usr || !trainingDayId) {
        return res.status(400).json({ message: "usr and trainingDayId are required" });
    }
    const user = await resolveUser(usr);
    if (!user) {
        return res.status(404).json({ message: "No user with given name" });
    }
    const session = await WorkoutSession.create({
        user: user._id,
        trainingDay: trainingDayId,
        exercises: [],
    });
    res.status(201).json(session);
});
apiRouter.post('/workout-sessions/:id/exercises/:exerciseId/sets', async (req, res) => {
    const { setNum, weight, reps } = req.body;
    if (setNum === undefined || weight === undefined || reps === undefined) {
        return res.status(400).json({ message: "setNum, weight, and reps are required" });
    }
    const session = await WorkoutSession.findById(req.params.id);
    if (!session) {
        return res.status(404).json({ message: "Session not found" });
    }
    let exerciseLog = session.exercises.find(e => e.exercise.toString() === req.params.exerciseId);
    if (!exerciseLog) {
        session.exercises.push({
            exercise: new mongoose.Types.ObjectId(req.params.exerciseId),
            sets: [],
            completed: false,
        });
        exerciseLog = session.exercises[session.exercises.length - 1];
    }
    const existingSet = exerciseLog.sets.find(s => s.setNum === setNum);
    if (existingSet) {
        existingSet.weight = weight;
        existingSet.reps = reps;
    }
    else {
        exerciseLog.sets.push({ setNum, weight, reps });
    }
    await session.save();
    res.json(session);
});
apiRouter.put('/workout-sessions/:id/exercises/:exerciseId/complete', async (req, res) => {
    const session = await WorkoutSession.findById(req.params.id);
    if (!session) {
        return res.status(404).json({ message: "Session not found" });
    }
    const exerciseLog = session.exercises.find(e => e.exercise.toString() === req.params.exerciseId);
    if (!exerciseLog) {
        return res.status(404).json({ message: "Exercise not logged in this session" });
    }
    exerciseLog.completed = true;
    const allDone = session.exercises.length > 0 &&
        session.exercises.every(e => e.completed);
    if (allDone) {
        session.finishedAt = new Date();
    }
    await session.save();
    res.json(session);
});
apiRouter.get('/workout-sessions/previous', async (req, res) => {
    const { usr, trainingDayId, exerciseId } = req.query;
    if (!usr || !trainingDayId || !exerciseId) {
        return res.status(400).json({ message: "usr, trainingDayId, and exerciseId are required" });
    }
    const user = await resolveUser(usr);
    if (!user) {
        return res.status(404).json({ message: "No user with given name" });
    }
    const session = await WorkoutSession.findOne({
        user: user._id,
        trainingDay: trainingDayId,
        finishedAt: { $ne: null },
        'exercises.exercise': exerciseId,
    }).sort({ finishedAt: -1 });
    if (!session) {
        return res.json(null);
    }
    const exerciseLog = session.exercises.find(e => e.exercise.toString() === exerciseId);
    res.json(exerciseLog ?? null);
});
app.use('/api', apiRouter);
app.listen(3000, () => console.log('Server runs on port 3000'));
//# sourceMappingURL=server.js.map