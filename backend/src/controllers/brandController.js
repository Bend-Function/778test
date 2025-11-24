import User from '../models/User.js';

export const saveProfile = async (req, res) => {
  const { userId, brandProfile } = req.body;
  if (!userId) return res.status(400).json({ message: 'userId required' });
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.brandProfile = brandProfile;
  await user.save();
  res.json({ message: 'Brand profile saved', brandProfile });
};

export const connectSocial = async (req, res) => {
  const { userId, platform, handle } = req.body;
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.socialAccounts.push({ platform, handle, status: 'connected' });
  await user.save();
  res.json({ message: 'Connected', accounts: user.socialAccounts });
};

export const disconnectSocial = async (req, res) => {
  const { userId, platform, handle } = req.body;
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.socialAccounts = user.socialAccounts.filter((a) => a.platform !== platform || a.handle !== handle);
  await user.save();
  res.json({ message: 'Disconnected', accounts: user.socialAccounts });
};
