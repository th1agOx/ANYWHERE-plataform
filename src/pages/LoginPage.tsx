import { useState } from 'react';
import { styled } from 'styled-components';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #F9FAFB; /* Usando cor do seu tema */
  padding: 1rem;
`;

const AuthBox = styled.div`
  background: white;
  padding: 2rem; /* Equivalente a theme.spacing(4) se estivesse usando o provider */
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  width: 100%;
  max-width: 400px;
`;

const Title = styled.h1`
  color: #111827; /* theme.colors.text */
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 1.5rem;
`;

const InputGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  color: #374151;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #D1D5DB;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #2563EB; /* theme.colors.primary */
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const Button = styled.button`
  width: 100%;
  background-color: #2563EB; /* theme.colors.primary */
  color: white;
  padding: 0.75rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #1D4ED8; /* theme.colors.secondary */
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const ErrorMsg = styled.p`
  color: #EF4444;
  font-size: 0.875rem;
  text-align: center;
  margin-bottom: 1rem;
`;

const ToggleText = styled.p`
  text-align: center;
  margin-top: 1.5rem;
  color: #6B7280;
  font-size: 0.875rem;

  a {
    color: #2563EB;
    font-weight: 500;
    cursor: pointer;
  }
`;

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false); // Alterna entre Login e Cadastro
  const [fullName, setFullName] = useState(''); // Apenas para cadastro
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        // CADASTRO
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        alert('Cadastro realizado! Verifique seu email para confirmar.');
      } else {
        // LOGIN
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        navigate('/products'); // Redireciona após login
      }
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <AuthBox>
        <Title>{isSignUp ? 'Criar Conta' : 'Entrar na EvolveTech'}</Title>
        
        {error && <ErrorMsg>{error}</ErrorMsg>}
        
        <form onSubmit={handleAuth}>
          {isSignUp && (
            <InputGroup>
              <Label>Nome Completo</Label>
              <Input 
                type="text" 
                required 
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="Seu nome"
              />
            </InputGroup>
          )}

          <InputGroup>
            <Label>Email</Label>
            <Input 
              type="email" 
              required 
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="seu@email.com"
            />
          </InputGroup>
          
          <InputGroup>
            <Label>Senha</Label>
            <Input 
              type="password" 
              required 
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="********"
              minLength={6}
            />
          </InputGroup>

          <Button type="submit" disabled={loading}>
            {loading ? 'Processando...' : (isSignUp ? 'Cadastrar' : 'Entrar')}
          </Button>
        </form>

        <ToggleText>
          {isSignUp ? 'Já tem uma conta?' : 'Ainda não tem conta?'}
          {' '}
          <a onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? 'Faça login' : 'Cadastre-se gratuitamente'}
          </a>
        </ToggleText>
      </AuthBox>
    </Container>
  );
}