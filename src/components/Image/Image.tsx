import styled from 'styled-components';
import type { ImageProps } from './Image.types';

const StyledImage = styled.img<{ $disabled: boolean }>`
  max-width: 100%;
  object-fit: cover;

  background-color: ${({ $disabled }) => ($disabled ? '#e5e7eb' : 'transparent')};

  filter: ${({ $disabled }) => ($disabled ? 'grayscale(100%)' : 'none')};

  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'inherit')};
`;

const Image = ({ disabled = false, onClick, ...props }: ImageProps) => {
  return (
    <StyledImage
      {...props}
      $disabled={disabled}
      aria-disabled={disabled}
      draggable={disabled ? false : props.draggable}
      tabIndex={disabled ? -1 : props.tabIndex}
      onClick={(event) => {
        if (disabled) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }

        onClick?.(event);
      }}
    />
  );
};

export default Image;
