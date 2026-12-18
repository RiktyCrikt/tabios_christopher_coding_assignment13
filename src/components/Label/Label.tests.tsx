import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Label from './Label';

describe('Label component', () => {
  it('renders visibly', () => {
    render(<Label text="Username" />);

    expect(screen.getByText('Username')).toBeVisible();
  });

  it('has a grey background when disabled', () => {
    render(<Label text="Username" disabled />);

    const label = screen.getByText('Username');

    expect(label).toHaveAttribute('aria-disabled', 'true');
    expect(getComputedStyle(label).backgroundColor).toBe('rgb(229, 231, 235)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<Label text="Username" disabled />);

    const label = screen.getByText('Username');

    expect(label).toHaveStyle({ cursor: 'not-allowed' });
  });

  it('does not trigger onClick when disabled', () => {
    const handleClick = vi.fn();

    render(<Label text="Username" disabled onClick={handleClick} />);

    screen.getByText('Username').click();

    expect(handleClick).not.toHaveBeenCalled();
  });

  it('displays a required indicator', () => {
    render(<Label text="Email Address" required />);

    expect(screen.getByText('*')).toBeVisible();
  });

  it('focuses the associated input when clicked', () => {
    render(
      <>
        <Label text="Username" htmlFor="username" />
        <input id="username" type="text" />
      </>
    );

    screen.getByText('Username').click();

    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('does not focus the associated input when disabled', () => {
    render(
      <>
        <Label text="Username" htmlFor="username" disabled />
        <input id="username" type="text" />
      </>
    );

    screen.getByText('Username').click();

    expect(screen.getByRole('textbox')).not.toHaveFocus();
  });

  it.each([
    ['small', '12px'],
    ['medium', '14px'],
    ['large', '18px'],
  ] as const)('renders the %s font size correctly', (size, fontSize) => {
    render(<Label text="Username" size={size} />);

    expect(screen.getByText('Username')).toHaveStyle({
      fontSize,
    });
  });
});
