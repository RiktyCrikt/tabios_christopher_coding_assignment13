import styled from 'styled-components';
import type { RadioButtonProps } from './RadioButton.types';

const StyledLabel = styled.label<{ $disabled: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 4px;

  background-color: ${({ $disabled }) => ($disabled ? '#e5e7eb' : 'transparent')};

  color: ${({ $disabled }) => ($disabled ? '#6b7280' : '#111827')};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
`;

const StyledRadio = styled.input`
  width: 18px;
  height: 18px;
  margin: 0;

  accent-color: #2563eb;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    accent-color: #9ca3af;
  }
`;

const RadioButton = ({ label, disabled = false, ...props }: RadioButtonProps) => {
  return (
    <StyledLabel $disabled={disabled}>
      <StyledRadio {...props} type="radio" disabled={disabled} />

      {label}
    </StyledLabel>
  );
};

export default RadioButton;
