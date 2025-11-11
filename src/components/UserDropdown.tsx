import { useState } from 'react';
import { styled } from 'styled-components';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Avatar } from './Avatar'; 

const DropdownContainer = styled.div`
  position: relative;
`;

const AvatarButton = styled.button`
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  border-radius: 50%;
  
  /* Animação de foco */
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ${(props) => props.theme.}30;
  }
`;

const Menu = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 12px); /* 12px abaixo do avatar */
  right: 0;
  width: 280px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  padding: 0.5rem;
  z-index: 100;

  /* Animação Minimalista */
  opacity: ${(props) => (props.$isOpen ? 1 : 0)};
  transform: ${(props) => (props.$isOpen ? 'translateY(0) scale(1)' : 'translateY(-10px) scale(0.95)')};
  visibility: ${(props) => (props.$isOpen ? 'visible' : 'hidden')};
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
  transform-origin: top right;
`;

const MenuHeader = styled.div`
  padding: 1rem 1rem 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-bottom: 1px solid #F3F4F6;
  margin-bottom: 0.5rem;
`;

const UserName = styled.span`
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  margin-top: 0.75rem;
  font-size: 1rem;
`;

const UserEmail = styled.span`
  color: #6B7280;
  font-size: 0.875rem;
  margin-bottom: 1rem;
`;

const MenuLink = styled(Link)`
  display: block;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  text-decoration: none;
  color: #4B5563;
  font-weight: 500;
  font-size: 0.95rem;

  &:hover {
    background-color: #F9FAFB;
    color: ${(props) => props.theme.colors.primary};
  }
`;

const LogoutButton = styled.button`
  width: 100%;
  padding: 0.75rem 1rem;
  text-align: left;
  color: #EF4444;
  font-weight: 500;
  font-size: 0.95rem;
  border-top: 1px solid #F3F4F6;
  margin-top: 0.5rem;

  &:hover {
    background-color: #FEF2F2;
  }
`;

export function UserDropdown() {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Pega os dados do perfil ou usa placeholders
  const userName = user?.user_metadata?.full_name || 'Usuário';
  const userEmail = user?.email || 'Carregando...';
  const userAvatar = user?.user_metadata?.avatar_url;

  return (
    <DropdownContainer>
      <AvatarButton onClick={() => setIsOpen(!isOpen)}>
        <Avatar src={userAvatar} alt={userName} size="md" />
      </AvatarButton>

      <Menu $isOpen={isOpen}>
        <MenuHeader>
          <Avatar src={userAvatar} alt={userName} size="lg" />
          <UserName>{userName}</UserName>
          <UserEmail>{userEmail}</UserEmail>
        </MenuHeader>
        
        <MenuLink to="/my-enrollments" onClick={() => setIsOpen(false)}>
          Minhas Matrículas
        </MenuLink>
        <MenuLink to="/profile" onClick={() => setIsOpen(false)}>
          Configurações (Upload Foto)
        </MenuLink>
        
        <LogoutButton onClick={signOut}>
          Sair da conta
        </LogoutButton>
      </Menu>
    </DropdownContainer>
  );
}