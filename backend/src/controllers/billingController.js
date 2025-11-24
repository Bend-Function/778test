export const plans = (_req, res) => {
  res.json({
    currentPlan: 'Free Trial',
    plans: [
      { name: 'Starter', price: '$29', features: ['AI posts', 'Scheduling'] },
      { name: 'Pro', price: '$79', features: ['Analytics', 'Multi-platform'] },
      { name: 'Enterprise', price: 'Contact us', features: ['Custom limits', 'Priority support'] },
    ],
  });
};

export const fakeCheckout = (req, res) => {
  const { plan } = req.body;
  res.json({ message: `Payment simulated for ${plan}`, status: 'success' });
};
