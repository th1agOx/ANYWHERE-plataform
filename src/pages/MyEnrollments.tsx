import { useEffect, useState } from 'react';
import { styled } from 'styled-components';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

// Interface para os dados que esperamos
interface Enrollment {
  id: number;
  product: {
    id: number;
    title: string;
    description: string;
  };
}

// Layout da Página
const PageContainer = styled.div`
  max-width: 1000px;
  margin: 2rem auto;
  padding: 2rem;
  font-family: 'Poppins', sans-serif;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #E5E7EB;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

const BackLink = styled(Link)`
  color: ${(props) => props.theme.colors.primary};
  text-decoration: none;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

const Section = styled.section`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #111827;
  margin: 0 0 1.5rem 0;
`;

// --- Mock do Gráfico "GitHub" ---
const ProgressGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(26, 1fr); /* 26 colunas para ~6 meses */
  grid-template-rows: repeat(7, 1fr); /* 7 dias da semana */
  gap: 3px;
  max-width: 500px;
`;

const ProgressDay = styled.div<{ $level: number }>`
  width: 15px;
  height: 15px;
  background-color: ${(props) => {
    switch (props.$level) {
      case 1: return '#C6E48B'; // Nível 1 (mock)
      case 2: return '#7BC96F'; // Nível 2
      case 3: return '#239A3B'; // Nível 3
      case 4: return '#196127'; // Nível 4
      default: return '#EBEDF0'; // Vazio
    }
  }};
  border-radius: 2px;
`;
// --- Fim do Gráfico ---

const CourseList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const CourseCard = styled(Link)`
  display: block;
  padding: 1.5rem;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  }
`;

const CourseTitle = styled.h3`
  margin: 0 0 0.5rem 0;
  color: ${(props) => props.theme.colors.text};
`;

const CourseDescription = styled.p`
  margin: 0;
  color: #6B7280;
`;

export default function MyEnrollmentsPage() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEnrollments() {
      if (!user) return;

      try {
        setLoading(true);
        // Query que "junta" as matrículas com os produtos
        const { data, error } = await supabase
          .from('enrollments')
          .select(`
            id,
            product:products ( id, title, description )
          `)
          .eq('user_id', user.id);

        if (error) throw error;
        
        if (data) {
          setEnrollments(data as Enrollment[]);
        }
      } catch (error: any) {
        console.error('Erro ao buscar matrículas:', error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEnrollments();
  }, [user]);

  // Mock de dados para o gráfico de progresso
  const mockProgress = Array.from({ length: 7 * 26 }).map(() => Math.floor(Math.random() * 5));

  return (
    <PageContainer>
      <Header>
        <Title>Minhas Matrículas</Title>
        <BackLink to="/products">Ver mais cursos</BackLink>
      </Header>

      <Section>
        <SectionTitle>Seu Progresso</SectionTitle>
        <p style={{ color: '#6B7280', marginTop: '-1rem', marginBottom: '1.5rem' }}>
          Veja sua atividade de estudos recente. (Dados de exemplo)
        </p>
        <ProgressGrid>
          {mockProgress.map((level, index) => (
            <ProgressDay key={index} $level={level} />
          ))}
        </ProgressGrid>
      </Section>

      <Section>
        <SectionTitle>Seus Cursos</SectionTitle>
        {loading && <p>Carregando...</p>}
        
        {!loading && enrollments.length === 0 && (
          <p style={{ color: '#6B7280' }}>
            Você ainda não se matriculou em nenhum curso.
          </p>
        )}

        <CourseList>
          {enrollments.map((enrollment) => (
            <CourseCard key={enrollment.id} to={`/cursos/${enrollment.product.id}`}>
              <CourseTitle>{enrollment.product.title}</CourseTitle>
              <CourseDescription>{enrollment.product.description}</CourseDescription>
            </CourseCard>
          ))}
        </CourseList>
      </Section>

    </PageContainer>
  );
}