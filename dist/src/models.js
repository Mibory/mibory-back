import mongoose, { Schema, Document, Types } from "mongoose";
const exerciseSchema = new Schema({
    name: { type: String, required: true },
    videoUrl: { type: String },
});
const userStateSchema = new Schema({
    name: { type: String, required: true },
    currentTrainingDay: { type: Number, default: 1 },
});
const trainingDayExerciseSchema = new Schema({
    exercise: { type: Schema.Types.ObjectId, ref: 'Exercise', required: true },
    sets: { type: Number, required: true, default: 3 },
    repsMin: { type: Number, required: true, default: 8 },
    repsMax: { type: Number },
    restSeconds: { type: Number, required: true, default: 90 },
}, { _id: false });
const trainingDaySchema = new Schema({
    user: { type: Schema.Types.ObjectId, required: true, ref: 'UserState' },
    dayNum: { type: Number, required: true },
    dayName: { type: String },
    exercises: [trainingDayExerciseSchema],
});
const setLogSchema = new Schema({
    setNum: { type: Number, required: true },
    weight: { type: Number, required: true },
    reps: { type: Number, required: true },
}, { _id: false });
const exerciseLogSchema = new Schema({
    exercise: { type: Schema.Types.ObjectId, ref: 'Exercise', required: true },
    sets: [setLogSchema],
    completed: { type: Boolean, default: false },
}, { _id: false });
const workoutSessionSchema = new Schema({
    user: { type: Schema.Types.ObjectId, required: true, ref: 'UserState' },
    trainingDay: { type: Schema.Types.ObjectId, required: true, ref: 'TrainingDay' },
    startedAt: { type: Date, required: true, default: Date.now },
    finishedAt: { type: Date },
    exercises: [exerciseLogSchema],
});
export const Exercise = mongoose.model('Exercise', exerciseSchema);
export const UserState = mongoose.model('UserState', userStateSchema);
export const TrainingDay = mongoose.model('TrainingDay', trainingDaySchema);
export const WorkoutSession = mongoose.model('WorkoutSession', workoutSessionSchema);
//# sourceMappingURL=models.js.map