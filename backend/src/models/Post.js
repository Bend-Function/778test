import mongoose from 'mongoose';

const generatedVersionSchema = new mongoose.Schema(
  {
    platform: String,
    text: String,
    hashtags: [String],
    metadata: Object,
  },
  { _id: false }
);

const postSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    idea: String,
    platform: String,
    content: String,
    versions: [generatedVersionSchema],
    scheduledFor: Date,
    status: { type: String, default: 'draft' },
    analytics: {
      likes: Number,
      comments: Number,
      shares: Number,
      reach: Number,
      impressions: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
