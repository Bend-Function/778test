import React from 'react';

const mockMetrics = [
  { platform: 'Instagram', followers: 1200, engagement: 4.2, reach: 15000 },
  { platform: 'LinkedIn', followers: 980, engagement: 3.8, reach: 9000 },
];

export default function Analytics() {
  return (
    <div className="card">
      <h2>Dashboard Overview</h2>
      <p>Mock metrics per platform. Replace with live analytics once APIs are connected.</p>
      <div className="grid">
        {mockMetrics.map((m) => (
          <div key={m.platform} className="output">
            <h4>{m.platform}</h4>
            <p>Followers: {m.followers}</p>
            <p>Engagement: {m.engagement}%</p>
            <p>Reach: {m.reach}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
