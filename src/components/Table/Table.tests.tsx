import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import Table from './Table';

const headers = ['Product', 'Quantity', 'Price'];

const rows = [
  ['Keyboard', 1, '$50'],
  ['Mouse', 2, '$40'],
  ['Monitor', 1, '$200'],
];

const footer = ['Total', 4, '$290'];

describe('Table component', () => {
  it('renders visibly', () => {
    render(<Table headers={headers} rows={rows} />);

    expect(screen.getByRole('table')).toBeVisible();
  });

  it('renders the table headers correctly', () => {
    render(<Table headers={headers} rows={rows} />);

    const columnHeaders = screen.getAllByRole('columnheader');

    expect(columnHeaders).toHaveLength(3);
    expect(columnHeaders[0]).toHaveTextContent('Product');
    expect(columnHeaders[1]).toHaveTextContent('Quantity');
    expect(columnHeaders[2]).toHaveTextContent('Price');
  });

  it('renders the table rows correctly', () => {
    render(<Table headers={headers} rows={rows} />);

    const table = screen.getByRole('table');
    const tableBody = table.querySelector('tbody')!;

    expect(within(tableBody).getAllByRole('row')).toHaveLength(3);
  });

  it('renders the table cells correctly', () => {
    render(<Table headers={headers} rows={rows} />);

    expect(screen.getAllByRole('cell')).toHaveLength(9);
    expect(screen.getByRole('cell', { name: 'Keyboard' })).toBeVisible();
    expect(screen.getByRole('cell', { name: 'Mouse' })).toBeVisible();
    expect(screen.getByRole('cell', { name: 'Monitor' })).toBeVisible();
  });

  it('renders the table footer correctly', () => {
    render(<Table headers={headers} rows={rows} footer={footer} />);

    const table = screen.getByRole('table');
    const tableFooter = table.querySelector('tfoot')!;

    expect(tableFooter).toBeVisible();
    expect(within(tableFooter).getAllByRole('cell')).toHaveLength(3);
    expect(within(tableFooter).getByText('Total')).toBeVisible();
    expect(within(tableFooter).getByText('4')).toBeVisible();
    expect(within(tableFooter).getByText('$290')).toBeVisible();
  });

  it('has a grey background when disabled', () => {
    render(<Table headers={headers} rows={rows} disabled />);

    const table = screen.getByRole('table');

    expect(getComputedStyle(table).backgroundColor).toBe('rgb(229, 231, 235)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<Table headers={headers} rows={rows} disabled />);

    expect(screen.getByRole('table')).toHaveStyle({
      cursor: 'not-allowed',
    });
  });

  it('does not trigger onClick when disabled', () => {
    const handleClick = vi.fn();

    render(<Table headers={headers} rows={rows} disabled onClick={handleClick} />);

    fireEvent.click(screen.getByRole('table'));

    expect(handleClick).not.toHaveBeenCalled();
  });
});
