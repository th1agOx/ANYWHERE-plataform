import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styled from 'styled-components';

// Um spinner simples para o estado de carregamento
const LoadingContainer = styled.div`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Poppins', sans-serif;
  color: #6B7280;
`;

export function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingContainer>Carregando...</LoadingContainer>;
  }

  if (!user) {
    // Redireciona para login, mas lembra de onde o usuário veio
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Se estiver logado, renderiza a rota filha
  return <Outlet />;
}