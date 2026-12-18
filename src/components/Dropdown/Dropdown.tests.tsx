import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Dropdown from './Dropdown';

const options = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Orange', value: 'orange' },
];

describe('Dropdown component', () => {
  it('renders visibly', () => {
    render(<Dropdown label="Fruit" options={options} />);

    expect(screen.getByRole('combobox', { name: 'Fruit' })).toBeVisible();
  });

  it('has a grey background when disabled', () => {
    render(<Dropdown label="Fruit" options={options} disabled />);

    const dropdown = screen.getByRole('combobox', { name: 'Fruit' });

    expect(dropdown).toBeDisabled();
    expect(getComputedStyle(dropdown).backgroundColor).toBe('rgb(229, 231, 235)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<Dropdown label="Fruit" options={options} disabled />);

    const dropdown = screen.getByRole('combobox', { name: 'Fruit' });

    expect(dropdown).toHaveStyle({ cursor: 'not-allowed' });
  });

  it('cannot receive focus when disabled', () => {
    render(<Dropdown label="Fruit" options={options} disabled />);

    const dropdown = screen.getByRole('combobox', { name: 'Fruit' });

    dropdown.focus();

    expect(dropdown).not.toHaveFocus();
  });

  it('allows the user to select an option', () => {
    const handleChange = vi.fn();

    render(<Dropdown label="Fruit" options={options} onChange={handleChange} />);

    const dropdown = screen.getByRole('combobox', { name: 'Fruit' });

    fireEvent.change(dropdown, { target: { value: 'banana' } });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(dropdown).toHaveValue('banana');
  });
});
