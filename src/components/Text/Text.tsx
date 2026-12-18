import styled from 'styled-components';
import type { TextProps } from './Text.types';

const fontSizes = {
  small: '12px',
  medium: '14px',
  large: '18px',
  'extra-large': '24px',
};

const fontWeights = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const StyledText = styled.p<{
  $size: NonNullable<TextProps['size']>;
  $weight: NonNullable<TextProps['weight']>;
  $align: NonNullable<TextProps['align']>;
  $color: string;
  $disabled: boolean;
}>`
  margin: 0;
  padding: 4px 8px;
  border-radius: 4px;
  line-height: 1.5;

  font-size: ${({ $size }) => fontSizes[$size]};
  font-weight: ${({ $weight }) => fontWeights[$weight]};
  text-align: ${({ $align }) => $align};

  color: ${({ $color, $disabled }) => ($disabled ? '#6b7280' : $color)};

  background: ${({ $disabled }) => ($disabled ? '#e5e7eb' : 'transparent')};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'inherit')};

  &[aria-disabled='true'] * {
    cursor: not-allowed;
    pointer-events: none;
  }
`;

const Text = ({
  children,
  as = 'p',
  size = 'medium',
  weight = 'normal',
  align = 'left',
  color = '#111827',
  disabled = false,
  ...props
}: TextProps) => {
  return (
    <StyledText
      {...props}
      as={as}
      $size={size}
      $weight={weight}
      $align={align}
      $color={color}
      $disabled={disabled}
      aria-disabled={disabled}
      inert={disabled}
    >
      {children}
    </StyledText>
  );
};

export default Text;
