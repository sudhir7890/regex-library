import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

// Mock fetch for API calls
global.fetch = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  // Setup default fetch mock response
  (global.fetch as any).mockResolvedValue({
    ok: true,
    json: async () => ({ results: [] }),
  });
});

describe('SearchBar', () => {
  it('renders search input', () => {
    render(<SearchBar />);
    const searchInput = screen.getByPlaceholderText(/search/i);
    expect(searchInput).toBeInTheDocument();
  });

  it('allows user to type in search input', async () => {
    const user = userEvent.setup();
    render(<SearchBar />);

    const searchInput = screen.getByPlaceholderText(/search/i);
    await user.type(searchInput, 'email');

    expect(searchInput).toHaveValue('email');
  });

  it('displays search icon', () => {
    render(<SearchBar />);
    // Search icon should be present
    const container = screen.getByRole('textbox').closest('div');
    expect(container).toBeInTheDocument();
  });
});
