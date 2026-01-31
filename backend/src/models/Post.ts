import mongoose, { Document, Schema } from 'mongoose';

export interface IPost extends Document {
  anonymousId: string;
  city: string;
  content: string;
  category: string;
  upvotes: number;
  downvotes: number;
  score: number;
  createdAt: Date;
  reportedCount: number;
  isHidden: boolean;
  votedBy: string[];
  reportedBy: string[];
}

const PostSchema: Schema = new Schema({
  anonymousId: { type: String, required: true, index: true },
  city: { type: String, required: true, index: true },
  content: { type: String, required: true, maxlength: 300 },
  category: { type: String, required: true },
  upvotes: { type: Number, default: 0 },
  downvotes: { type: Number, default: 0 },
  score: { type: Number, default: 0, index: true },
  createdAt: { type: Date, default: Date.now, index: true },
  reportedCount: { type: Number, default: 0 },
  isHidden: { type: Boolean, default: false },
  votedBy: [{ type: String }],
  reportedBy: [{ type: String }]
});

PostSchema.pre('save', function(next) {
  const post = this as unknown as IPost;
  post.score = post.upvotes - post.downvotes;
  next();
});

export default mongoose.model<IPost>('Post', PostSchema);