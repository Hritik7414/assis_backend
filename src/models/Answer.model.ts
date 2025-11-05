import mongoose, { Document, Schema } from 'mongoose';

export interface IAnswer extends Document {
	questionId: mongoose.Types.ObjectId;
	content: string;
	createdBy: mongoose.Types.ObjectId;
	createdAt: Date;
}

const answerSchema = new Schema<IAnswer>(
	{
		questionId: {
			type: Schema.Types.ObjectId,
			ref: 'Question',
			required: true,
		},
		content: {
			type: String,
			required: [true, 'Answer content is required'],
			trim: true,
			minlength: [5, 'Answer must be at least 5 characters'],
		},
		createdBy: {
			type: Schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
	},
	{
		timestamps: true,
	}
);

export default mongoose.model<IAnswer>('Answer', answerSchema);

