import User from '../models/User.js';

export const register = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
  try {
    const user = await User.create({ email, password });
    res.status(201).json({ user, onboardingRedirect: '/onboarding' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password, rememberMe } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  user.rememberMe = !!rememberMe;
  await user.save();
  res.json({ user, redirect: '/dashboard' });
};

export const reset = async (_req, res) => {
  res.json({ message: 'Password reset link sent (mock)' });
};
