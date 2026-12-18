import type { ButtonProps } from './Button.types';
import styled from 'styled-components';

const StyledButton = styled.button<{
  $variant: 'primary' | 'secondary' | 'outline';
  $size: 'small' | 'medium' | 'large';
}>`
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s ease;

  background: ${({ $variant }) =>
    $variant === 'primary' ? '#2563eb' : $variant === 'secondary' ? '#e5e7eb' : 'transparent'};

  color: ${({ $variant }) => ($variant === 'secondary' ? '#111827' : '#ffffff')};

  border: ${({ $variant }) => ($variant === 'outline' ? '1px solid #2563eb' : 'none')};

  color: ${({ $variant }) =>
    $variant === 'outline' ? '#2563eb' : $variant === 'secondary' ? '#111827' : '#ffffff'};

  padding: ${({ $size }) =>
    $size === 'small' ? '6px 12px' : $size === 'large' ? '14px 24px' : '10px 18px'};

  font-size: ${({ $size }) => ($size === 'small' ? '12px' : $size === 'large' ? '16px' : '14px')};

  &:disabled {
    background: #9ca3af;
    color: #ffffff;
    border-color: #9ca3af;
    cursor: not-allowed;
    opacity: 1;
  }
`;

const Button = ({ label, variant = 'primary', size = 'medium', ...props }: ButtonProps) => {
  return (
    <StyledButton $variant={variant} $size={size} {...props}>
      {label}
    </StyledButton>
  );
};

export default Button;
