import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('framer-motion');

test('renders hero section headline', async () => {
  render(<App />);
  const headlineElement = await screen.findByText(/Grow Your Reddit Presence on Autopilot/i);
  expect(headlineElement).toBeInTheDocument();
});
