import styled from 'styled-components';
import type { TableProps } from './Table.types';

const StyledTable = styled.table<{ $disabled: boolean }>`
  width: 100%;
  border-collapse: collapse;

  background-color: ${({ $disabled }) => ($disabled ? '#e5e7eb' : '#ffffff')};

  color: ${({ $disabled }) => ($disabled ? '#6b7280' : '#111827')};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'inherit')};

  th,
  td {
    padding: 12px;
    border: 1px solid #d1d5db;
    text-align: left;
  }

  thead,
  tfoot {
    background-color: ${({ $disabled }) => ($disabled ? '#d1d5db' : '#f3f4f6')};

    font-weight: 600;
  }
`;

const Table = ({ headers, rows, footer, disabled = false, onClick, ...props }: TableProps) => {
  return (
    <StyledTable
      {...props}
      $disabled={disabled}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : props.tabIndex}
      onClick={(event) => {
        if (disabled) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }

        onClick?.(event);
      }}
    >
      {/* Table Header */}
      <thead>
        <tr>
          {headers.map((header, index) => (
            <th key={index} scope="col">
              {header}
            </th>
          ))}
        </tr>
      </thead>

      {/* Table Body */}
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>

      {/* Table Footer */}
      {footer && (
        <tfoot>
          <tr>
            {footer.map((cell, index) => (
              <td key={index}>{cell}</td>
            ))}
          </tr>
        </tfoot>
      )}
    </StyledTable>
  );
};

export default Table;
