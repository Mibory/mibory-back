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
    userId: string;
    dayNum: number;
    exercises: Types.ObjectId[];
}

const exerciseSchema = new Schema<IExercise>({
    name: {type: String, required: true},
    videoUrl: {type: String, required: true},
});

const userStateSchema = new Schema<IUserState>({
    userId: {type: String, required: true},
    name: {type: String, required: true},
    currentTrainingDay: {type: Number, default: 1},
});

const trainingDaySchema = new Schema<ITrainingDay>({
    userId: {type: String, required: true},
    dayNum: {type: Number, required: true},
    exercises: [{
        type: Schema.Types.ObjectId,
        ref: 'Exercise'
    }]
});

export const Exercise = mongoose.model<IExercise>('Exercise', exerciseSchema);
export const UserState = mongoose.model<IUserState>('UserState', userStateSchema);
export const TrainingDay = mongoose.model<ITrainingDay>('TrainingDay', trainingDaySchema);