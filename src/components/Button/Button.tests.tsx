import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Button from './Button';
import { vi } from 'vitest';

describe('Button component', () => {
  it('renders visibly', () => {
    render(<Button label="Test Button" />);

    const button = screen.getByRole('button', {
      name: 'Test Button',
    });

    expect(button).toBeVisible();
  });

  it('has a grey background when disabled', () => {
    render(<Button label="Disabled Button" disabled />);

    const button = screen.getByRole('button', {
      name: 'Disabled Button',
    });

    expect(button).toBeDisabled();
    expect(getComputedStyle(button).backgroundColor).toBe('rgb(156, 163, 175)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<Button label="Disabled Button" disabled />);

    const button = screen.getByRole('button', {
      name: 'Disabled Button',
    });

    expect(button).toHaveStyle({
      cursor: 'not-allowed',
    });
  });
  it('does not trigger onClick when disabled', () => {
    const handleClick = vi.fn();

    render(<Button label="Disabled Button" disabled onClick={handleClick} />);

    const button = screen.getByRole('button', {
      name: 'Disabled Button',
    });

    button.click();

    expect(handleClick).not.toHaveBeenCalled();
  });
});
