import mongoose, { Document, Schema } from 'mongoose';

export interface IInsight extends Document {
	questionId: mongoose.Types.ObjectId;
	summary: string;
	createdBy: mongoose.Types.ObjectId;
	createdAt: Date;
}

const insightSchema = new Schema<IInsight>(
	{
		questionId: {
			type: Schema.Types.ObjectId,
			ref: 'Question',
			required: true,
			unique: true,
		},
		summary: {
			type: String,
			required: [true, 'Summary is required'],
			trim: true,
			minlength: [10, 'Summary must be at least 10 characters'],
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

export default mongoose.model<IInsight>('Insight', insightSchema);

