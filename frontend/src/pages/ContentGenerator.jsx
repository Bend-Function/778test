import React, { useState } from 'react';
import { api, getUserId } from '../api.js';

const platformOptions = ['Instagram', 'Facebook', 'LinkedIn', 'Twitter'];

export default function ContentGenerator() {
  const [idea, setIdea] = useState('');
  const [platform, setPlatform] = useState(platformOptions[0]);
  const [content, setContent] = useState('');
  const [hashtags, setHashtags] = useState([]);
  const [adapted, setAdapted] = useState([]);

  const generate = async () => {
    const userId = getUserId();
    const { data } = await api.post('/content/generate', { idea, platform, userId });
    setContent(data.content);
  };

  const regenerate = () => generate();

  const fetchHashtags = async () => {
    const { data } = await api.post('/content/hashtags', { idea, platform });
    setHashtags(data.hashtags || []);
  };

  const adapt = async () => {
    const { data } = await api.post('/content/adapt', { idea, platforms: platformOptions });
    setAdapted(data.versions || []);
  };

  return (
    <div className="card">
      <h2>AI Content Generator (AWS Bedrock)</h2>
      <div className="row">
        <input placeholder="Idea" value={idea} onChange={(e) => setIdea(e.target.value)} />
        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          {platformOptions.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <button onClick={generate}>Generate</button>
        <button onClick={regenerate}>Regenerate</button>
      </div>
      {content && (
        <div className="output">
          <h3>Generated</h3>
          <p>{content}</p>
          <small>{`Character count: ${content.length}`}</small>
        </div>
      )}
      <div className="row">
        <button onClick={fetchHashtags}>Recommend Hashtags</button>
        <button onClick={adapt}>Multi-Platform Adaptation</button>
      </div>
      {hashtags.length > 0 && <p>{hashtags.join(' ')}</p>}
      {adapted.length > 0 && (
        <div className="grid">
          {adapted.map((v) => (
            <div key={v.platform} className="output">
              <h4>{v.platform}</h4>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
