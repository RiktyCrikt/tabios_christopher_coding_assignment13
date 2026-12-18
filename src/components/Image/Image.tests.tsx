import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Image from './Image';

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect width='300' height='200' fill='blue'/%3E%3C/svg%3E";

describe('Image component', () => {
  it('renders visibly', () => {
    render(<Image src={imageSrc} alt="Sample image" />);

    expect(screen.getByRole('img')).toBeVisible();
  });

  it('has a grey background when disabled', () => {
    render(<Image src={imageSrc} alt="Sample image" disabled />);

    const image = screen.getByRole('img');

    expect(getComputedStyle(image).backgroundColor).toBe('rgb(229, 231, 235)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<Image src={imageSrc} alt="Sample image" disabled />);

    expect(screen.getByRole('img')).toHaveStyle({
      cursor: 'not-allowed',
    });
  });

  it('does not trigger onClick when disabled', () => {
    const handleClick = vi.fn();

    render(<Image src={imageSrc} alt="Sample image" disabled onClick={handleClick} />);

    fireEvent.click(screen.getByRole('img'));

    expect(handleClick).not.toHaveBeenCalled();
  });

  it('prevents dragging when disabled', () => {
    render(<Image src={imageSrc} alt="Sample image" disabled />);

    expect(screen.getByRole('img')).toHaveAttribute('draggable', 'false');
  });
});
