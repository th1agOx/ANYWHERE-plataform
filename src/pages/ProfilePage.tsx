import { useState, useEffect } from 'react';
import { styled } from 'styled-components';
import { supabase } from '../lib/supabase';

import { Link } from 'react-router-dom';
import { FiCamera, FiArrowLeft, FiUser, FiMail } from 'react-icons/fi';


const PageContainer = styled.div`
  max-width: 600px;
  margin: 4rem auto;
  padding: 0 1.5rem;
  font-family: 'Poppins', sans-serif;
`;

const Header = styled.div`
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #111827;
  margin: 0;
`;

const BackLink = styled(Link)`
  display: flex;
  align-items: center;
  color: #6B7280;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
  
  &:hover {
    color: #111827;
  }
  
  svg {
    margin-right: 0.5rem;
  }
`;

const ProfileCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  border: 1px solid #E5E7EB;
`;

const AvatarUploadContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2.5rem;
`;

const AvatarWrapper = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  margin-bottom: 1rem;
`;

const ProfileAvatarImage = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid white;
  box-shadow: 0 4px 14px rgba(0,0,0,0.1);
  background-color: #F3F4F6;
`;

const AvatarEditButton = styled.label`
  position: absolute;
  bottom: 0;
  right: 0;
  background-color: #2563EB; /* Primary Blue */
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: 3px solid white;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);

  &:hover {
    background-color: #1D4ED8;
    transform: scale(1.05);
  }
`;

const HiddenInput = styled.input`
  display: none;
`;

const InputGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  color: #374151;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  
  svg {
    margin-right: 0.5rem;
    color: #9CA3AF;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.875rem 1rem;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s;
  box-sizing: border-box;
  background-color: #F9FAFB;
  color: #1F2937;

  &:focus {
    outline: none;
    background-color: white;
    border-color: #2563EB;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }

  &:disabled {
    background-color: #F3F4F6;
    color: #9CA3AF;
    cursor: not-allowed;
  }
`;

const Button = styled.button`
  width: 100%;
  background-color: #2563EB;
  color: white;
  padding: 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 1rem;

  &:hover:not(:disabled) {
    background-color: #1D4ED8;
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: wait;
  }
`;

const Message = styled.div<{ $type: 'success' | 'error' }>`
  background-color: ${(props) => (props.$type === 'success' ? '#ECFDF5' : '#FEF2F2')};
  color: ${(props) => (props.$type === 'success' ? '#059669' : '#DC2626')};
  padding: 1rem;
  border-radius: 8px;
  font-size: 0.875rem;
  text-align: center;
  margin-top: 1.5rem;
  border: 1px solid ${(props) => (props.$type === 'success' ? '#A7F3D0' : '#FECACA')};
`;

export default function ProfilePage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  
  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
         return; 
      }

      setEmail(user.email || '');

      try {
        const { data, error } = await supabase
          .from('profile')
          .select('full_name, avatar_url')
          .eq('id', user.id)
          .single();
          
        if (error) throw error;
        
        if (data) {
          setFullName(data.full_name || '');
          setAvatarUrl(data.avatar_url || null);
        }
      } catch (error: any) {
        console.error("Erro ao buscar perfil:", error.message);
      }
    }
    fetchProfile();
  }, []);


  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) return;
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const file = event.target.files[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}_${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    setLoading(true);
    setMessage(null);
    
    try {
      // 1. Upload
      const { error: uploadError } = await supabase.storage
        .from('avatars') 
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2. URL Pública
      const { data } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      const publicUrl = data.publicUrl;

      // 3. Atualiza tabela profile
      const { error: updateError } = await supabase
        .from('profile')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id);
        
      if (updateError) throw updateError;

      // 4. Atualiza meta-dados do Auth (para refletir em outros lugares s/ refresh)
      await supabase.auth.updateUser({
        data: { avatar_url: publicUrl }
      });

      setAvatarUrl(publicUrl);
      setMessage({ type: 'success', text: 'Foto de perfil atualizada!' });

    } catch (error: any) {
      setMessage({ type: 'error', text: 'Erro ao enviar imagem: ' + error.message });
    } finally {
      setLoading(false);
    }
  };

  // Atualizar Nome
  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Usuário não logado');

      const { error } = await supabase
        .from('profile')
        .update({ full_name: fullName })
        .eq('id', user.id);
      
      if (error) throw error;
      
      // Atualiza metadados globais
      await supabase.auth.updateUser({
        data: { full_name: fullName }
      });

      setMessage({ type: 'success', text: 'Informações salvas com sucesso!' });
    } catch (error: any) {
      setMessage({ type: 'error', text: 'Erro ao atualizar: ' + error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <Header>
        <BackLink to="/products">
          <FiArrowLeft /> Voltar para Cursos
        </BackLink>
      </Header>
      
      <ProfileCard>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <Title>Editar Perfil</Title>
            <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>Gerencie suas informações pessoais</p>
        </div>

        <AvatarUploadContainer>
          <AvatarWrapper>
            <ProfileAvatarImage 
              src={avatarUrl || `https://ui-avatars.com/api/?name=${fullName}&background=random`} 
              alt="Avatar do usuário" 
            />
            <AvatarEditButton htmlFor="avatar-upload">
              <FiCamera />
            </AvatarEditButton>
            <HiddenInput 
              id="avatar-upload"
              type="file"
              accept="image/png, image/jpeg"
              onChange={handleAvatarUpload}
              disabled={loading}
            />
          </AvatarWrapper>
        </AvatarUploadContainer>

        <form onSubmit={handleProfileUpdate}>
          <InputGroup>
            <Label><FiUser /> Nome Completo</Label>
            <Input
              type="text"
              placeholder="Como você quer ser chamado?"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={loading}
            />
          </InputGroup>

          <InputGroup>
            <Label><FiMail /> Email</Label>
            <Input
              type="email"
              value={email}
              disabled 
              style={{ cursor: 'not-allowed', opacity: 0.7 }}
            />
            <p style={{ fontSize: '0.75rem', color: '#9CA3AF', marginTop: '0.25rem' }}>
              Para alterar seu email, entre em contato com o suporte.
            </p>
          </InputGroup>
          
          <Button type="submit" disabled={loading}>
            {loading ? 'Salvando alterações...' : 'Salvar Alterações'}
          </Button>

          {message && <Message $type={message.type}>{message.text}</Message>}
        </form>
      </ProfileCard>
    </PageContainer>
  );
}