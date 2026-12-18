import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import RadioButton from './RadioButton';

describe('RadioButton component', () => {
  it('renders visibly', () => {
    render(<RadioButton label="Option 1" />);

    expect(screen.getByRole('radio')).toBeVisible();
  });

  it('renders the label correctly', () => {
    render(<RadioButton label="Option 1" />);

    expect(screen.getByText('Option 1')).toBeVisible();
    expect(screen.getByRole('radio', { name: 'Option 1' })).toBeVisible();
  });

  it('is unchecked by default', () => {
    render(<RadioButton label="Option 1" />);

    expect(screen.getByRole('radio')).not.toBeChecked();
  });

  it('is checked when defaultChecked is true', () => {
    render(<RadioButton label="Option 1" defaultChecked />);

    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('has a grey background when disabled', () => {
    render(<RadioButton label="Option 1" disabled />);

    const radio = screen.getByRole('radio');
    const label = radio.closest('label')!;

    expect(getComputedStyle(label).backgroundColor).toBe('rgb(229, 231, 235)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<RadioButton label="Option 1" disabled />);

    expect(screen.getByRole('radio')).toHaveStyle({
      cursor: 'not-allowed',
    });
  });

  it('cannot be selected when disabled', () => {
    const handleChange = vi.fn();

    render(<RadioButton label="Option 1" disabled onChange={handleChange} />);

    const radio = screen.getByRole('radio');

    expect(radio).toBeDisabled();

    radio.click();

    expect(radio).not.toBeChecked();
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('triggers onChange when selected', () => {
    const handleChange = vi.fn();

    render(<RadioButton label="Option 1" onChange={handleChange} />);

    const radio = screen.getByRole('radio');

    radio.click();

    expect(radio).toBeChecked();
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('allows only one selected radio button in a group', () => {
    render(
      <>
        <RadioButton label="Small" name="size" value="small" />

        <RadioButton label="Medium" name="size" value="medium" defaultChecked />

        <RadioButton label="Large" name="size" value="large" />
      </>
    );

    const small = screen.getByRole('radio', { name: 'Small' });
    const medium = screen.getByRole('radio', { name: 'Medium' });
    const large = screen.getByRole('radio', { name: 'Large' });

    expect(medium).toBeChecked();

    large.click();

    expect(small).not.toBeChecked();
    expect(medium).not.toBeChecked();
    expect(large).toBeChecked();
  });
});
