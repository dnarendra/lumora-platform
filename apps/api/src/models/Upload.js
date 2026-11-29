import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const fileSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
    userId: { type: String, default: null },
    fileName: { type: String, default: null },
    fileUrl: { type: String, default: null },
    fileType: { type: String, default: null },
    fileSize: { type: Number, default: null },
    originalname: { type: String, default: null },
    createdOn: { type: Date, default: Date.now() },
    updatedOn: { type: Date, default: Date.now() },
    active: { type: Boolean, default: true },
    status: { type: Boolean, default: true },
});

export const filesModel = mongoose.model('filesModel', fileSchema);

//module.exports = filesModel;