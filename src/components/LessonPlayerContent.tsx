import React, { useState } from 'react';
import styled from 'styled-components';
import { FiPlayCircle } from 'react-icons/fi';

export interface Lesson {
  id: number;
  title: string;
  vimeo_id: string;
  duration_minutes: number;
  order: number;
}

interface LessonPlayerProps {
  courseTitle: string;
  lessons: Lesson[];
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100vh - 70px); // Desconta altura do Header
  background-color: #111827; // Fundo escuro imersivo
  color: white;

  @media (min-width: 1024px) {
    flex-direction: row;
  }
`;

const VideoSection = styled.div`
  flex: 1;
  background: black;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
`;

const PlayerWrapper = styled.div`
  position: relative;
  padding-bottom: 56.25%; /* Aspect Ratio 16:9 */
  height: 0;
  width: 100%;
  
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
  }
`;

const PlaylistSection = styled.div`
  width: 100%;
  background-color: #1F2937;
  border-left: 1px solid #374151;
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  @media (min-width: 1024px) {
    width: 400px;
    height: 100%;
  }
`;

const PlaylistHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid #374151;
  background: #111827;

  h2 {
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0 0 0.5rem 0;
    color: white;
  }

  p {
    font-size: 0.875rem;
    color: #9CA3AF;
    margin: 0;
  }
`;

const LessonItem = styled.div<{ $active: boolean }>`
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  cursor: pointer;
  transition: background-color 0.2s;
  background-color: ${props => props.$active ? '#374151' : 'transparent'};
  border-left: 4px solid ${props => props.$active ? '#2563EB' : 'transparent'};

  &:hover {
    background-color: #374151;
  }

  &:not(:last-child) {
    border-bottom: 1px solid #374151;
  }
`;

const LessonNumber = styled.span`
  font-size: 0.875rem;
  color: #9CA3AF;
  margin-right: 1rem;
  min-width: 20px;
`;

const LessonInfo = styled.div`
  flex: 1;
`;

const LessonTitle = styled.h4`
  font-size: 0.95rem;
  font-weight: 500;
  margin: 0 0 0.25rem 0;
  color: white;
`;

const LessonDuration = styled.span`
  font-size: 0.75rem;
  color: #9CA3AF;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const NoVideoPlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #6B7280;
  font-size: 1.2rem;
`;

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ courseTitle, lessons }) => {
  // Estado para controlar qual aula está tocando. Começa na primeira.
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(lessons[0] || null);

  if (!lessons || lessons.length === 0) {
    return (
      <Container>
        <NoVideoPlaceholder>Não há aulas disponíveis para este curso.</NoVideoPlaceholder>
      </Container>
    );
  }

  return (
    <Container>
      <VideoSection>
        {currentLesson ? (
          <PlayerWrapper>
            {/* O Player do Vimeo dinâmico */}
            <iframe
              src={`https://player.vimeo.com/video/${currentLesson.vimeo_id}?badge=0&autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0`}
              allow="autoplay; fullscreen; picture-in-picture"
              title={currentLesson.title}
            />
          </PlayerWrapper>
        ) : (
          <NoVideoPlaceholder>Selecione uma aula</NoVideoPlaceholder>
        )}
        
        {/* Título abaixo do vídeo */}
        <div style={{ padding: '1.5rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>
            {currentLesson?.title || courseTitle}
          </h1>
        </div>
      </VideoSection>

      <PlaylistSection>
        <PlaylistHeader>
          <h2>Conteúdo do Curso</h2>
          <p>{lessons.length} Aulas • {courseTitle}</p>
        </PlaylistHeader>

        {lessons.map((lesson, index) => (
          <LessonItem 
            key={lesson.id} 
            $active={currentLesson?.id === lesson.id}
            onClick={() => setCurrentLesson(lesson)}
          >
            <LessonNumber>{index + 1}</LessonNumber>
            <LessonInfo>
              <LessonTitle>{lesson.title}</LessonTitle>
              <LessonDuration>
                <FiPlayCircle size={14} /> 
                {lesson.duration_minutes} min
              </LessonDuration>
            </LessonInfo>
            {/* Ícone de Play Ativo */}
            {currentLesson?.id === lesson.id ? (
              <FiPlayCircle color="#2563EB" size={20} />
            ) : null}
          </LessonItem>
        ))}
      </PlaylistSection>
    </Container>
  );
};