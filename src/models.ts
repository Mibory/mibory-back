import mongoose, { Schema, Document, Types } from "mongoose";

export interface IExercise extends Document {
    name: string;
    videoUrl?: string;
}

export interface IUserState extends Document {
    name: string;
    currentTrainingDay: number;
}

export interface ITrainingDayExercise {
    exercise: Types.ObjectId;
    sets: number;
    repsMin: number;
    repsMax?: number;
    restSeconds: number;
}

export interface ITrainingDay extends Document {
    user: Types.ObjectId;
    dayNum: number;
    dayName?: string;
    exercises: ITrainingDayExercise[];
}

export interface ISetLog {
    setNum: number;
    weight: number;
    reps: number;
}

export interface IExerciseLog {
    exercise: Types.ObjectId;
    sets: ISetLog[];
    completed: boolean;
}

export interface IWorkoutSession extends Document {
    user: Types.ObjectId;
    trainingDay: Types.ObjectId;
    startedAt: Date;
    finishedAt?: Date;
    exercises: IExerciseLog[];
}

const exerciseSchema = new Schema<IExercise>({
    name: { type: String, required: true },
    videoUrl: { type: String },
});

const userStateSchema = new Schema<IUserState>({
    name: { type: String, required: true },
    currentTrainingDay: { type: Number, default: 1 },
});

const trainingDayExerciseSchema = new Schema<ITrainingDayExercise>({
    exercise: { type: Schema.Types.ObjectId, ref: 'Exercise', required: true },
    sets: { type: Number, required: true, default: 3 },
    repsMin: { type: Number, required: true, default: 8 },
    repsMax: { type: Number },
    restSeconds: { type: Number, required: true, default: 90 },
}, { _id: false });

const trainingDaySchema = new Schema<ITrainingDay>({
    user: { type: Schema.Types.ObjectId, required: true, ref: 'UserState' },
    dayNum: { type: Number, required: true },
    dayName: { type: String },
    exercises: [trainingDayExerciseSchema],
});

const setLogSchema = new Schema<ISetLog>({
    setNum: { type: Number, required: true },
    weight: { type: Number, required: true },
    reps: { type: Number, required: true },
}, { _id: false });

const exerciseLogSchema = new Schema<IExerciseLog>({
    exercise: { type: Schema.Types.ObjectId, ref: 'Exercise', required: true },
    sets: [setLogSchema],
    completed: { type: Boolean, default: false },
}, { _id: false });

const workoutSessionSchema = new Schema<IWorkoutSession>({
    user: { type: Schema.Types.ObjectId, required: true, ref: 'UserState' },
    trainingDay: { type: Schema.Types.ObjectId, required: true, ref: 'TrainingDay' },
    startedAt: { type: Date, required: true, default: Date.now },
    finishedAt: { type: Date },
    exercises: [exerciseLogSchema],
});

export const Exercise = mongoose.model<IExercise>('Exercise', exerciseSchema);
export const UserState = mongoose.model<IUserState>('UserState', userStateSchema);
export const TrainingDay = mongoose.model<ITrainingDay>('TrainingDay', trainingDaySchema);
export const WorkoutSession = mongoose.model<IWorkoutSession>('WorkoutSession', workoutSessionSchema);
