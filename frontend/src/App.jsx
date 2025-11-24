import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import Onboarding from './pages/Onboarding.jsx';
import SocialConnect from './pages/SocialConnect.jsx';
import ContentGenerator from './pages/ContentGenerator.jsx';
import Scheduler from './pages/Scheduler.jsx';
import Analytics from './pages/Analytics.jsx';
import Billing from './pages/Billing.jsx';

const Nav = () => (
  <nav className="nav">
    <Link to="/">Home</Link>
    <Link to="/login">Login</Link>
    <Link to="/register">Register</Link>
    <Link to="/onboarding">Onboarding</Link>
    <Link to="/connect">Connect Accounts</Link>
    <Link to="/generate">Generate</Link>
    <Link to="/schedule">Schedule</Link>
    <Link to="/analytics">Analytics</Link>
    <Link to="/billing">Billing</Link>
  </nav>
);

const Home = () => (
  <div className="card">
    <h1>AI-Powered Social Media Marketing Manager</h1>
    <p>End-to-end MERN starter wired for AWS Bedrock content generation. Add your Bedrock API keys to begin.</p>
    <ul>
      <li>Registration & login flows with onboarding redirect.</li>
      <li>Brand profile capture, social connection placeholders.</li>
      <li>AI post generation, regeneration, hashtags, and multi-platform adaptation.</li>
      <li>Scheduling and immediate publish mocks.</li>
      <li>Mock analytics dashboard.</li>
      <li>Fake billing page with non-functional pay buttons.</li>
    </ul>
  </div>
);

export default function App() {
  return (
    <div className="layout">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/connect" element={<SocialConnect />} />
        <Route path="/generate" element={<ContentGenerator />} />
        <Route path="/schedule" element={<Scheduler />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/billing" element={<Billing />} />
      </Routes>
    </div>
  );
}
