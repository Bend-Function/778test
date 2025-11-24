import React, { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Billing() {
  const [plans, setPlans] = useState([]);
  const [currentPlan, setCurrentPlan] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/billing/plans').then(({ data }) => {
      setPlans(data.plans);
      setCurrentPlan(data.currentPlan);
    });
  }, []);

  const checkout = async (plan) => {
    const { data } = await api.post('/billing/checkout', { plan });
    setMessage(`${data.message} (no card charged)`);
  };

  return (
    <div className="card">
      <h2>Billing & Subscription</h2>
      <p>Current plan: {currentPlan}</p>
      <div className="grid">
        {plans.map((plan) => (
          <div key={plan.name} className="output">
            <h4>{plan.name}</h4>
            <p>{plan.price}</p>
            <ul>
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <button onClick={() => checkout(plan.name)}>Fake Pay</button>
          </div>
        ))}
      </div>
      {message && <p className="muted">{message}</p>}
    </div>
  );
}
