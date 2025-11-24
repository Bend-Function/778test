import Post from '../models/Post.js';

export const schedule = async (req, res) => {
  const { postId, datetime } = req.body;
  const post = await Post.findById(postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  post.scheduledFor = datetime;
  post.status = 'scheduled';
  await post.save();
  res.json({ message: 'Scheduled', post });
};

export const publish = async (req, res) => {
  const { postId } = req.body;
  const post = await Post.findById(postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  post.status = 'published';
  await post.save();
  res.json({ message: 'Published (mock)', post });
};

export const calendar = async (_req, res) => {
  const posts = await Post.find({ status: 'scheduled' });
  res.json({ posts });
};
