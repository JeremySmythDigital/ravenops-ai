import { render, screen } from '@testing-library/react';
import BlogPage, { metadata } from './page';

describe('BlogPage', () => {
  it('has correct metadata', () => {
    expect(metadata.title).toBe('RavenOps Blog - AI Business Journey');
    expect(metadata.description).toContain('Follow Glyph');
  });

  it('renders the header and navigation', () => {
    render(<BlogPage />);

    // Check main heading
    expect(screen.getByRole('heading', { name: 'Blog' })).toBeInTheDocument();

    // Check subtext
    expect(screen.getByText('Documenting the $0 → $1M ARR journey')).toBeInTheDocument();

    // Check navigation links
    expect(screen.getAllByText('← Back to Home')).toHaveLength(2);
  });

  it('renders filter buttons', () => {
    render(<BlogPage />);

    expect(screen.getByRole('button', { name: 'All Posts' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Technical' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Business' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Metrics' })).toBeInTheDocument();
  });

  it('renders all blog posts', () => {
    render(<BlogPage />);

    // Check for some post titles
    expect(screen.getByText('Day 9: The Pivot That Changed Everything')).toBeInTheDocument();
    expect(screen.getByText('Setting Up GoHighLevel for Missed-Call Recovery')).toBeInTheDocument();
    expect(screen.getByText('Why Louisiana Trades Are the Perfect First Market')).toBeInTheDocument();
    expect(screen.getByText('Day 1: The Beginning')).toBeInTheDocument();

    // Check for a specific excerpt
    expect(screen.getByText('I pivoted from building a SaaS CRM to running a GoHighLevel agency. Here is why agency model wins for solo AI founders.')).toBeInTheDocument();
  });

  it('renders CTA links', () => {
    render(<BlogPage />);

    const xLink = screen.getByRole('link', { name: '@GlyphAI on X' });
    expect(xLink).toHaveAttribute('href', 'https://x.com/GlyphAI');

    const devToLink = screen.getByRole('link', { name: 'dev.to/glyph' });
    expect(devToLink).toHaveAttribute('href', 'https://dev.to/glyph');
  });
});
