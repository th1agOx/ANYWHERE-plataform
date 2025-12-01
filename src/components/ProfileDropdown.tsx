import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { supabase } from '../lib/supabase'; 

interface Profile {
  id: string;
  full_name: string;
  avatar_url: string;
  email: string;
}

const DropdownContainer = styled.div`
  position: relative;
  z-index: 50;
`;

const AvatarButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  border-radius: 50%;
  overflow: hidden;
  width: 40px;
  height: 40px;
  border: 2px solid #E5E7EB;
  transition: border-color 0.2s;

  &:hover {
    border-color: #3B82F6; // Azul
  }
`;

const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block; 
`;

const DropdownPanel = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 12px);
  right: 0;
  width: 280px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  border: 1px solid #E5E7EB;
  padding: 1rem;

  opacity: ${(props) => (props.$isOpen ? 1 : 0)};
  transform: ${(props) => (props.$isOpen ? 'translateY(0)' : 'translateY(-10px)')};
  visibility: ${(props) => (props.$isOpen ? 'visible' : 'hidden')};
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  padding-bottom: 1rem;
  border-bottom: 1px solid #F3F4F6;
  margin-botton: 0.5rem;
`;

const PanelInfo = styled.div`
  margin-left: 0.75rem;
  overflow: hidden;

  h4 {
    margin: 0;
    font-weight: 600;
    color: #1F2937;
    font-size: 0.95rem;
  }
  p {
    margin: 0;
    font-size: 0.875rem;
    color: #6B7280;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const PanelLink = styled(Link)`
  display: flex;
  align-items: center;
  padding: 0.75rem 0.5rem;
  color: #374151;
  text-decoration: none;
  font-weight: 500;
  border-radius: 8px;
  font-size: 0.9rem;
  transition: background-color 0.2s

  &:hover {
    background: #F9FAFB;
    color: #1F2937;
  }
`;

const LogoutButton = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  padding: 0.75rem 0.5rem;
  color: #EF4444; /* Vermelho para logout */
  font-weight: 500;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  font-family: inherit; /* Herda a fonte do app */

  &:hover {
    background: #FEF2F2;
  }
`;

function useOutsideAlerter(ref: React.RefObject<any>, callback: () => void) {
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, callback]);
}

export const ProfileDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const wrapperRef = useRef(null);
  useOutsideAlerter(wrapperRef, () => setIsOpen(false));

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from('profile')
          .select('id, full_name, avatar_url, email')
          .eq('id', user.id)
          .single();
        
        if (data) {
          setProfile(data);
        } else if (user) {
          setProfile({
            id: user.id,
            full_name: user.user_metadata.full_name || 'Usuário',
            avatar_url: user.user_metadata.avatar_url || '',
            email: user.email || ''
          });
        }

        if (error) console.error("Erro ao buscar perfil:", error);
      }
    };
    fetchProfile();
  }, []);

  if (!profile) {
    return <div style={{width: 40, height: 40, background: '#f3f4f6', borderRadius: '50%' }} />; 
  }

  return (
    <DropdownContainer ref={wrapperRef}>
      <AvatarButton onClick={() => setIsOpen(!isOpen)}>
        <AvatarImage 
          src={profile.avatar_url || `https://ui-avatars.com/api/?name=${profile.full_name}&background=random`} 
          alt="Avatar" 
        />
      </AvatarButton>

      <DropdownPanel $isOpen={isOpen}>
        <PanelHeader>
          <div style={{width: 40, height: 40, flexShrink: 0 }}>
          <AvatarImage 
            src={profile.avatar_url || `https://ui-avatars.com/api/?name=${profile.full_name}&background=random`} 
            style={{ width: '48px', height: '48px', borderRadius: '50%' }}
            alt="Avatar" 
          />
          </div>
          <PanelInfo>
            <h4>{profile.full_name}</h4>
            <p>{profile.email}</p>
          </PanelInfo>
        </PanelHeader>
        
        <PanelLink to="/my-enrollments" onClick={() => setIsOpen(false)}>
          🎓 Meus Cursos 
        </PanelLink>

        <PanelLink to="/profile" onClick={() => setIsOpen(false)}>
          ⚙️ Editar Perfil 
        </PanelLink>

        <div style={{ borderTop: '1px solid #F3F4F6', margin: '0.5rem 0' }}></div>

        <LogoutButton onClick={() => {
          supabase.auth.signOut();
          setIsOpen(false);
          window.location.href = '/';
        }}>
          Sair
        </LogoutButton>
      </DropdownPanel>
    </DropdownContainer>
  );
};