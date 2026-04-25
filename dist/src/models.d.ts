import mongoose, { Document, Types } from "mongoose";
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
export declare const Exercise: mongoose.Model<IExercise, {}, {}, {}, mongoose.Document<unknown, {}, IExercise, {}, mongoose.DefaultSchemaOptions> & IExercise & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IExercise>;
export declare const UserState: mongoose.Model<IUserState, {}, {}, {}, mongoose.Document<unknown, {}, IUserState, {}, mongoose.DefaultSchemaOptions> & IUserState & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUserState>;
export declare const TrainingDay: mongoose.Model<ITrainingDay, {}, {}, {}, mongoose.Document<unknown, {}, ITrainingDay, {}, mongoose.DefaultSchemaOptions> & ITrainingDay & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ITrainingDay>;
export declare const WorkoutSession: mongoose.Model<IWorkoutSession, {}, {}, {}, mongoose.Document<unknown, {}, IWorkoutSession, {}, mongoose.DefaultSchemaOptions> & IWorkoutSession & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IWorkoutSession>;
//# sourceMappingURL=models.d.ts.map