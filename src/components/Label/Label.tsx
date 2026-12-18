import styled from 'styled-components';
import type { LabelProps } from './Label.types';

const StyledLabel = styled.label<{
  $size: 'small' | 'medium' | 'large';
  $disabled: boolean;
}>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: 600;

  font-size: ${({ $size }) => ($size === 'small' ? '12px' : $size === 'large' ? '18px' : '14px')};

  background: ${({ $disabled }) => ($disabled ? '#e5e7eb' : 'transparent')};

  color: ${({ $disabled }) => ($disabled ? '#6b7280' : '#111827')};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};
`;

const RequiredIndicator = styled.span`
  color: #dc2626;
`;

const Label = ({
  text,
  size = 'medium',
  required = false,
  disabled = false,
  htmlFor,
  onClick,
  ...props
}: LabelProps) => {
  return (
    <StyledLabel
      {...props}
      $size={size}
      $disabled={disabled}
      htmlFor={htmlFor}
      aria-disabled={disabled}
      onClick={(event) => {
        if (disabled) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }

        onClick?.(event);
      }}
    >
      {text}

      {required && <RequiredIndicator aria-hidden="true">*</RequiredIndicator>}
    </StyledLabel>
  );
};

export default Label;
