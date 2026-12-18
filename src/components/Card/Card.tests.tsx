import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from './Card';

describe('Card component', () => {
  it('renders visibly', () => {
    render(<Card>Test Card Content</Card>);

    expect(screen.getByText('Test Card Content')).toBeVisible();
  });

  it('has a grey background when disabled', () => {
    render(<Card disabled>Disabled Card Content</Card>);

    const card = screen.getByText('Disabled Card Content').closest("[aria-disabled='true']");

    expect(card).not.toBeNull();

    expect(getComputedStyle(card!).backgroundColor).toBe('rgb(229, 231, 235)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<Card disabled>Disabled Card Content</Card>);

    const card = screen.getByText('Disabled Card Content').closest("[aria-disabled='true']");

    expect(card).not.toBeNull();

    expect(getComputedStyle(card!).cursor).toBe('not-allowed');
  });

  it('prevents pointer interaction with child buttons when disabled', () => {
    const handleClick = vi.fn();

    render(
      <Card disabled>
        <button onClick={handleClick}>Learn More</button>
      </Card>
    );

    const button = screen.getByRole('button', {
      name: 'Learn More',
    });

    expect(button.closest('[inert]')).not.toBeNull();

    expect(getComputedStyle(button).pointerEvents).toBe('none');
  });
});
