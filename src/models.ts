import mongoose, { Schema, Document, Types } from "mongoose";

export interface IExercise extends Document {
    name: string;
    videoUrl: string;
}

export interface IUserState extends Document {
    userId: string;
    name: string;
    currentTrainingDay: number;
}

export interface ITrainingDay extends Document {
    user: Types.ObjectId;
    dayNum: number;
    dayName?: string;
    exercises: Types.ObjectId[];
}

const exerciseSchema = new Schema<IExercise>({
    name: { type: String, required: true },
    videoUrl: { type: String, required: true },
});

const userStateSchema = new Schema<IUserState>({
    name: { type: String, required: true },
    currentTrainingDay: { type: Number, default: 1 },
});

const trainingDaySchema = new Schema<ITrainingDay>({
    user: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: 'UserState'
    },
    dayNum: {
        type: Number,
        required: true
    },
    exercises: [{
        type: Schema.Types.ObjectId,
        ref: 'Exercise'
    }],
    dayName: { type: String }
});

export const Exercise = mongoose.model<IExercise>('Exercise', exerciseSchema);
export const UserState = mongoose.model<IUserState>('UserState', userStateSchema);
export const TrainingDay = mongoose.model<ITrainingDay>('TrainingDay', trainingDaySchema);