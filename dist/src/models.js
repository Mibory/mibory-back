import mongoose, { Schema, Document, Types } from "mongoose";
const exerciseSchema = new Schema({
    name: { type: String, required: true },
    videoUrl: { type: String, required: true },
});
const userStateSchema = new Schema({
    userId: { type: String, required: true },
    name: { type: String, required: true },
    currentTrainingDay: { type: Number, default: 1 },
});
const trainingDaySchema = new Schema({
    userId: { type: String, required: true },
    dayNum: { type: Number, required: true },
    exercises: [{
            type: Schema.Types.ObjectId,
            ref: 'Exercise'
        }]
});
export const Exercise = mongoose.model('Exercise', exerciseSchema);
export const UserState = mongoose.model('UserState', userStateSchema);
export const TrainingDay = mongoose.model('TrainingDay', trainingDaySchema);
//# sourceMappingURL=models.js.map