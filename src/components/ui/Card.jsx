import Tilt from 'react-parallax-tilt';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export function Card({
  children,
  className = '',
  wrapperClassName = 'h-full',
  enableTilt = false,
  as: Component = 'div',
  ...props
}) {
  const { canTilt } = useDeviceCapabilities();
  const activeTilt = enableTilt && canTilt;

  const cardElement = (
    <Component
      className={`rounded-2xl border border-border-subtle bg-bg-card transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );

  if (!activeTilt) {
    return cardElement;
  }

  return (
    <Tilt
      tiltMaxAngleX={6}
      tiltMaxAngleY={6}
      perspective={950}
      scale={1.015}
      transitionSpeed={450}
      glareEnable
      glareMaxOpacity={0.12}
      glareColor="#18C5D4"
      glarePosition="all"
      glareBorderRadius="1rem"
      className={wrapperClassName}
    >
      {cardElement}
    </Tilt>
  );
}
