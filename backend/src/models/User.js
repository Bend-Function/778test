import mongoose from 'mongoose';

const socialAccountSchema = new mongoose.Schema(
  {
    platform: String,
    handle: String,
    status: { type: String, default: 'disconnected' },
  },
  { _id: false }
);

const brandProfileSchema = new mongoose.Schema(
  {
    businessName: String,
    description: String,
    industry: String,
    targetAudience: String,
    tone: String,
    logoUrl: String,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true },
    password: String,
    rememberMe: { type: Boolean, default: false },
    brandProfile: brandProfileSchema,
    socialAccounts: [socialAccountSchema],
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
