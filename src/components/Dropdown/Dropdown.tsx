import styled from 'styled-components';
import { useId } from 'react';
import type { DropdownProps } from './Dropdown.types';

const DropdownContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const DropdownLabel = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #111827;
`;

const StyledSelect = styled.select<{ $disabled: boolean }>`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid ${({ $disabled }) => ($disabled ? '#9ca3af' : '#d1d5db')};
  border-radius: 6px;
  background: ${({ $disabled }) => ($disabled ? '#e5e7eb' : '#ffffff')};
  color: ${({ $disabled }) => ($disabled ? '#6b7280' : '#111827')};
  font-size: 14px;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};

  &:focus {
    outline: none;
    border-color: ${({ $disabled }) => ($disabled ? '#9ca3af' : '#2563eb')};
    box-shadow: ${({ $disabled }) => ($disabled ? 'none' : '0 0 0 2px rgba(37, 99, 235, 0.2)')};
  }

  &:disabled {
    opacity: 1;
  }
`;

const Dropdown = ({
  label,
  options,
  placeholder = 'Select an option',
  disabled = false,
  ...props
}: DropdownProps) => {
  const generatedId = useId();
  const selectId = props.id ?? generatedId;
  return (
    <DropdownContainer>
      {label && <DropdownLabel htmlFor={selectId}>{label}</DropdownLabel>}

      <StyledSelect id={selectId} $disabled={disabled} disabled={disabled} {...props}>
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </StyledSelect>
    </DropdownContainer>
  );
};

export default Dropdown;
