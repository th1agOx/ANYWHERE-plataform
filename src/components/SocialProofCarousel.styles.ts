import styled, { keyframes } from 'styled-components';

const fillAnimation = keyframes`
  from { width: 0%; }
  to { width: 100%; }
`;

export const CarouselContainer = styled.div`
  width: 100%;
  max-width: 700px; /* Ajuste a largura conforme o design da sua página */
  margin: 2rem auto; /* Centraliza e dá espaço (era a área vermelha) */
  overflow: hidden; /* Garante que só um card apareça */
`;

export const TestimonialCard = styled.div`
  background: #ffffff;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  padding: 1.5rem 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  
  /* Usamos 'animation' aqui para a entrada suave (fade-in),
    não para a transição de slide, dando um "feeling" mais elegante
    do que um carrossel padrão.
  */
  animation: fadeIn 0.8s ease-in-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

export const ProfileImage = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin-right: 1rem;
  border: 2px solid #F3F4F6;
`;

export const ProfileInfo = styled.div`
  flex: 1;
`;

export const ProfileName = styled.h4`
  font-weight: 600;
  color: #111827;
  margin: 0;
`;

export const ProfileRole = styled.p`
  font-size: 0.875rem;
  color: #6B7280;
  margin: 0;
`;

export const StarsContainer = styled.div`
  color: #F59E0B; /* Amarelo/Laranja */
  font-size: 1rem;
  span {
    margin-left: 2px;
  }
`;

export const Comment = styled.p`
  font-size: 1rem;
  color: #374151;
  line-height: 1.6;
  margin: 0 0 1.5rem 0;
  font-style: italic;
`;

export const TimerLine = styled.div`
  width: 100%;
  height: 4px;
  background: #E5E7EB;
  border-radius: 4px;
  overflow: hidden;
`;

export const TimerLineFill = styled.div`
  height: 100%;
  background: #2563EB; /* Azul primário */
  border-radius: 4px;
  /* Aplica a animação de 10s */
  animation: ${fillAnimation} 10s linear;
`;