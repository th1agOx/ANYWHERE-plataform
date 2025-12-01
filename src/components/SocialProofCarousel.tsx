import React, { useState, useEffect } from 'react';
import { mockTestimonials } from '../data/testimonialData';

import {
  CarouselContainer,
  TestimonialCard,
  CardHeader,
  ProfileImage,
  ProfileInfo,
  ProfileName,
  ProfileRole,
  StarsContainer,
  Comment,
  TimerLine,
  TimerLineFill
} from './SocialProofCarousel.styles';

const Stars = ({ count }: { count: number }) => (
  <StarsContainer>
    {Array.from({ length: 5 }, (_, i) => (
      <span key={i}>{i < count ? '★' : '☆'}</span>
    ))}
  </StarsContainer>
);

export const SocialProofCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
   
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        (prevIndex + 1) % mockTestimonials.length
      );
    }, 10000); 

   
    return () => clearInterval(interval);
  }, []);

  return (
    <CarouselContainer>
      <TestimonialCard key={currentIndex}>
        <CardHeader>
          <ProfileImage 
            src={mockTestimonials[currentIndex].avatarUrl} 
            alt={mockTestimonials[currentIndex].name} 
          />
          <ProfileInfo>
            <ProfileName>{mockTestimonials[currentIndex].name}</ProfileName>
            <ProfileRole>{mockTestimonials[currentIndex].role}</ProfileRole>
          </ProfileInfo>
          <Stars count={mockTestimonials[currentIndex].stars} />
        </CardHeader>
        <Comment>
          "{mockTestimonials[currentIndex].comment}"
        </Comment>
        <TimerLine>
          <TimerLineFill />
        </TimerLine>
      </TestimonialCard>
    </CarouselContainer>
  );
};