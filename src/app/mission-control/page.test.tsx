import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import MissionControl from './page';

describe('MissionControl', () => {
  it('renders the header correctly', () => {
    render(<MissionControl />);

    // Check heading
    const heading = screen.getByRole('heading', { level: 1, name: /mission control/i });
    expect(heading).toBeInTheDocument();

    // Check Back to Home link
    const link = screen.getByRole('link', { name: /← back to home/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/');
  });

  it('renders the iframe with correct attributes', () => {
    render(<MissionControl />);

    const iframe = screen.getByTitle('Revenue Tracker');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute('src', 'https://revenue-tracker-eosin.vercel.app');
  });
});
