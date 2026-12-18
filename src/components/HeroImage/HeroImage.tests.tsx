import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import HeroImage from './HeroImage';

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='400'%3E%3Crect width='1200' height='400' fill='blue'/%3E%3C/svg%3E";

describe('HeroImage component', () => {
  it('renders visibly', () => {
    render(<HeroImage src={imageSrc} data-testid="hero-image" />);

    expect(screen.getByTestId('hero-image')).toBeVisible();
  });

  it('renders the title correctly', () => {
    render(<HeroImage src={imageSrc} title="Welcome to our website" />);

    expect(
      screen.getByRole('heading', {
        name: 'Welcome to our website',
      })
    ).toBeVisible();
  });

  it('has a grey background when disabled', () => {
    render(<HeroImage src={imageSrc} disabled data-testid="hero-image" />);

    const hero = screen.getByTestId('hero-image');

    expect(getComputedStyle(hero).backgroundColor).toBe('rgb(229, 231, 235)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<HeroImage src={imageSrc} disabled data-testid="hero-image" />);

    expect(screen.getByTestId('hero-image')).toHaveStyle({
      cursor: 'not-allowed',
    });
  });

  it('does not trigger onClick when disabled', () => {
    const handleClick = vi.fn();

    render(<HeroImage src={imageSrc} disabled onClick={handleClick} data-testid="hero-image" />);

    fireEvent.click(screen.getByTestId('hero-image'));

    expect(handleClick).not.toHaveBeenCalled();
  });
});
