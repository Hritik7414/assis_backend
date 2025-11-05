import mongoose, { Document, Schema } from 'mongoose';

export interface IQuestion extends Document {
	title: string;
	description: string;
	tags: string[];
	createdBy: mongoose.Types.ObjectId;
	createdAt: Date;
}

const questionSchema = new Schema<IQuestion>(
	{
		title: {
			type: String,
			required: [true, 'Title is required'],
			trim: true,
			minlength: [5, 'Title must be at least 5 characters'],
		},
		description: {
			type: String,
			required: [true, 'Description is required'],
			trim: true,
			minlength: [10, 'Description must be at least 10 characters'],
		},
		tags: {
			type: [String],
			default: [],
			validate: {
				validator: function (tags: string[]) {
					return tags.length <= 10;
				},
				message: 'Maximum 10 tags allowed',
			},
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

// Index for search functionality
questionSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default mongoose.model<IQuestion>('Question', questionSchema);

