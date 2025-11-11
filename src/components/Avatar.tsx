import styled from 'styled-components';

interface AvatarProps {
  src?: string | null;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: '32px',
  md: '48px',
  lg: '64px',
};

const AvatarContainer = styled.div<{ size: 'sm' | 'md' | 'lg' }>`
  width: ${(props) => sizeMap[props.size]};
  height: ${(props) => sizeMap[props.size]};
  border-radius: 50%;
  overflow: hidden;
  background-color: #E5E7EB; // Um cinza claro para placeholder
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white; // Opcional: borda branca para destacar
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
`;

const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const AvatarPlaceholder = styled.span`
  color: #6B7280; // Texto cinza escuro
  font-weight: 600;
  font-size: 0.875rem;
`;

export function Avatar({ src, alt = 'Avatar', size = 'md' }: AvatarProps) {
  if (src) {
    return (
      <AvatarContainer size={size}>
        <AvatarImage src={src} alt={alt} />
      </AvatarContainer>
    );
  }

  return (
    <AvatarContainer size={size}>
      <AvatarPlaceholder>{alt.charAt(0).toUpperCase()}</AvatarPlaceholder>
    </AvatarContainer>
  );
}