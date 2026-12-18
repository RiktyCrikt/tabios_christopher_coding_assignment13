import styled from 'styled-components';
import type { HeroImageProps } from './HeroImage.types';

const StyledHero = styled.div<{
  $height: string;
  $disabled: boolean;
}>`
  position: relative;
  width: 100%;
  height: ${({ $height }) => $height};
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  background-color: ${({ $disabled }) => ($disabled ? '#e5e7eb' : '#111827')};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'inherit')};
`;

const BackgroundImage = styled.img<{ $disabled: boolean }>`
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;

  filter: ${({ $disabled }) => ($disabled ? 'grayscale(100%)' : 'brightness(60%)')};

  opacity: ${({ $disabled }) => ($disabled ? 0.4 : 1)};

  pointer-events: none;
`;

const HeroTitle = styled.h1<{ $disabled: boolean }>`
  position: relative;
  margin: 0;
  padding: 16px;
  text-align: center;

  color: ${({ $disabled }) => ($disabled ? '#4b5563' : '#ffffff')};
`;

const HeroImage = ({
  src,
  title,
  height = '300px',
  disabled = false,
  onClick,
  ...props
}: HeroImageProps) => {
  return (
    <StyledHero
      {...props}
      $height={height}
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
      <BackgroundImage src={src} alt="" $disabled={disabled} draggable={false} />

      {title && <HeroTitle $disabled={disabled}>{title}</HeroTitle>}
    </StyledHero>
  );
};

export default HeroImage;
