import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';

import { supabase } from '../lib/supabase';
import { LessonPlayer, type Lesson } from '../components/LessonPlayerContent';
import { FiLock, FiArrowLeft } from 'react-icons/fi';

const PageContainer = styled.div`
  min-height: 100vh;
  background-color: #F9FAFB;
`;

const LoadingContainer = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #6B7280;
  font-size: 1.2rem;
`;

const ErrorContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #111827;
  color: white;
  text-align: center;
  padding: 2rem;
`;

const BackButton = styled(Link)`
  margin-top: 2rem;
  padding: 0.75rem 1.5rem;
  background: #2563EB;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background 0.2s;

  &:hover {
    background: #1D4ED8;
  }
`;

export default function LessonPage() {
  const { productId } = useParams<{ productId: string }>();
  const [loading, setLoading] = useState(true);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [courseTitle, setCourseTitle] = useState('');
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  useEffect(() => {
    async function fetchCourseContent() {
      if (!productId) return;

      try {
        setLoading(true);

        // 1. Busca informações do Produto
        const { data: productData, error: productError } = await supabase
          .from('product')
          .select('title')
          .eq('id', productId)
          .single();

        if (productError) throw productError;
        setCourseTitle(productData.title);

        // 2. Busca as Aulas (A RLS vai filtrar automaticamente)
        // Se o usuário não tiver matrícula, isso deve retornar vazio ou erro dependendo da config
        const { data: lessonData, error: lessonError } = await supabase
          .from('lesson')
          .select('*')
          .eq('product_id', productId)
          .order('order', { ascending: true });

        if (lessonError) throw lessonError;

        // VERIFICAÇÃO DE SEGURANÇA NO FRONT
        // Se a query retornou 0 aulas, provavelmente a RLS bloqueou porque não tem matrícula
        if (!lessonData || lessonData.length === 0) {
          setHasAccess(false);
        } else {
          setHasAccess(true);
          setLessons(lessonData);
        }

      } catch (error) {
        console.error("Erro ao carregar curso:", error);
        setHasAccess(false);
      } finally {
        setLoading(false);
      }
    }

    fetchCourseContent();
  }, [productId]);

  if (loading) {
    return <LoadingContainer>Carregando ambiente de aula...</LoadingContainer>;
  }

  // Estado de Bloqueio (Sem matrícula)
  if (hasAccess === false) {
    return (
      <ErrorContainer>
        <FiLock size={64} color="#EF4444" style={{ marginBottom: '1rem' }} />
        <h1>Acesso Restrito</h1>
        <p style={{ color: '#9CA3AF', maxWidth: '500px', margin: '1rem auto' }}>
          Você não possui uma matrícula ativa para este curso ou o pagamento ainda está sendo processado.
        </p>
        <BackButton to="/products">
          <FiArrowLeft /> Voltar para o Catálogo
        </BackButton>
      </ErrorContainer>
    );
  }

  // Renderiza o Player Real
  return (
    <PageContainer>
      {/* Header simples para voltar */}
      <div style={{ background: '#111827', padding: '1rem 2rem', borderBottom: '1px solid #374151' }}>
        <Link to="/my-enrollments" style={{ color: '#9CA3AF', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
          <FiArrowLeft /> Voltar para Meus Cursos
        </Link>
      </div>
      
      <LessonPlayer courseTitle={courseTitle} lessons={lessons} />
    </PageContainer>
  );
}