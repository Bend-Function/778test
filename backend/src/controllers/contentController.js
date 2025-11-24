import Post from '../models/Post.js';
import { generateContent } from '../services/bedrockService.js';

export const generate = async (req, res) => {
  const { idea, platform = 'instagram', userId } = req.body;
  if (!idea) return res.status(400).json({ message: 'idea required' });
  const prompt = `Platform: ${platform}. Idea: ${idea}. Generate a concise social post.`;
  try {
    const content = await generateContent({ prompt });
    const post = await Post.create({ userId, idea, platform, content, status: 'generated' });
    res.json({ content, postId: post._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const adapt = async (req, res) => {
  const { idea, platforms = [] } = req.body;
  if (!idea || platforms.length === 0) return res.status(400).json({ message: 'idea and platforms required' });
  try {
    const versions = await Promise.all(
      platforms.map(async (platform) => {
        const prompt = `Create a ${platform} post for idea: ${idea}. Tailor tone, length, and hashtags appropriately.`;
        const text = await generateContent({ prompt });
        return { platform, text };
      })
    );
    res.json({ versions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const hashtags = async (req, res) => {
  const { idea, platform = 'instagram' } = req.body;
  if (!idea) return res.status(400).json({ message: 'idea required' });
  try {
    const prompt = `Suggest 8 hashtags for ${platform} about: ${idea}. Mix of popular and niche.`;
    const text = await generateContent({ prompt });
    const hashtags = text
      .split(/[,\n]/)
      .map((t) => t.trim())
      .filter((t) => t.startsWith('#'));
    res.json({ hashtags });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
