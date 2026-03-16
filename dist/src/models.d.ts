import mongoose, { Document, Types } from "mongoose";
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
//# sourceMappingURL=models.d.ts.map