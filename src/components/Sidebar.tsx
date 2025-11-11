import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { Avatar } from './Avatar';
import { useAuth } from '../context/AuthContext' 

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SidebarContainer = styled.aside<{ $isOpen: boolean }>`
  width: 280px;
  background: white;
  box-shadow: 2px 0 8px rgba(0,0,0,0.05);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease;
  z-index: 100;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    transform: ${(props) => (props.$isOpen ? 'translateX(0)' : 'translateX(-100%)')};
  }
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #F3F4F6;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const UserName = styled.span`
  font-weight: 600;
  color: #111827;
  font-size: 1rem;
`;

const UserEmail = styled.span`
  color: #6B7280;
  font-size: 0.875rem;
`;

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const NavItem = styled.li`
  width: 100%;
`;

const NavLink = styled(Link)<{ $isActive: boolean }>`
  display: block;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  text-decoration: none;
  color: ${(props) => (props.$isActive ? '#2563EB' : '#4B5563')};
  background-color: ${(props) => (props.$isActive ? '#EFF6FF' : 'transparent')};
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background-color: #F3F4F6;
    color: #111827;
  }
`;

const LogoutButton = styled.button`
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  color: #EF4444;
  font-weight: 500;
  border-radius: 8px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #FEF2F2;
  }
`;

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const { user, signOut } = useAuth(); // Hook de autenticação

  // Placeholder se o usuário não tiver perfil carregado ainda
  const userName = user?.user_metadata?.full_name || 'Usuário';
  const userEmail = user?.email || '';
  const userAvatar = user?.user_metadata?.avatar_url;

  return (
    <>
      <SidebarContainer $isOpen={isOpen}>
        <UserProfile>
          <Avatar src={userAvatar} alt={userName} size="md" />
          <UserInfo>
            <UserName>{userName}</UserName>
            <UserEmail>{userEmail}</UserEmail>
          </UserInfo>
        </UserProfile>

        <nav>
          <NavList>
            <NavItem>
              <NavLink to="/products" $isActive={location.pathname === '/products'} onClick={onClose}>
                Cursos Disponíveis
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/my-enrollments" $isActive={location.pathname === '/my-enrollments'} onClick={onClose}>
                Minhas Matrículas
              </NavLink>
            </NavItem>
             {/* Adicione mais links aqui conforme necessário */}
          </NavList>
        </nav>

        <LogoutButton onClick={signOut}>
          Sair da conta
        </LogoutButton>
      </SidebarContainer>
      
      {/* Overlay para mobile */}
      {isOpen && <div 
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', zIndex: 90
        }} 
        onClick={onClose} 
      />}
    </>
  );
}