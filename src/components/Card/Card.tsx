import styled from 'styled-components';
import type { CardProps } from './Card.types';

const StyledCard = styled.div<{ $disabled: boolean }>`
  background: ${({ $disabled }) => ($disabled ? '#e5e7eb' : '#ffffff')};
  border: 1px solid ${({ $disabled }) => ($disabled ? '#9ca3af' : '#e5e7eb')};
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};

  &[aria-disabled='true'] * {
    cursor: not-allowed;
    pointer-events: none;
  }
`;

const CardHeading = styled.h2`
  margin: 0 0 12px;
  color: #111827;
  font-size: 20px;
`;

const CardContent = styled.div`
  color: #4b5563;
  font-size: 14px;
  line-height: 1.6;
`;

const Card = ({ heading, children, disabled = false, ...props }: CardProps) => {
  return (
    <StyledCard $disabled={disabled} aria-disabled={disabled} inert={disabled} {...props}>
      {heading && <CardHeading>{heading}</CardHeading>}

      <CardContent>{children}</CardContent>
    </StyledCard>
  );
};

export default Card;
