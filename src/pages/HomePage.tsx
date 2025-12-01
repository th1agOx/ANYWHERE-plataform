import { Link } from "react-router-dom";
import { styled } from "styled-components";
import { SocialProofCarousel } from "../components/SocialProofCarousel";

const Container = styled.div`
  font-family: 'Poppins', sans-serif;
  background-color: #F9FAFB;
  color: #111827;
  min-height: 100vh;
`;

const Header = styled.header`
  background: white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  padding: 1.5rem 0;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const NavLink = styled(Link)`
  color: #4B5563;
  font-weight: 500;
  text-decoration: none;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  transition: all 0.2s;
  
  &:hover {
    background-color: #F9FAFB;
  }
`;

const SignUpButton = styled(Link)`
  background-color: #2563EB; /* theme.colors.primary */
  color: white;
  padding: 0.5rem 1.25rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #1D4ED8; /* theme.colors.secondary */
  }
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563EB;
`;

const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
`;

const HeroSection = styled.section`
  text-align: center;
  margin-bottom: 4rem;
`;

const HeroTitle = styled.h2`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: #6B7280;
  max-width: 600px;
  margin: 0 auto;
`;

const WelcomeContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  margin: 3rem 0;
`;

const WelcomeText = styled.p`
  font-size: 1.125rem;
  line-height: 1.7;
  color: #6B7280;
  margin-bottom: 2rem;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  strong {
    color: #2563EB;
    font-weight: 600;
  }
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background: #2563EB;
  color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
  
  &:hover {
    background: #1D4ED8;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(37, 99, 235, 0.3);
  }
`;

const Footer = styled.footer`
  background: #111827;
  color: white;
  padding: 3rem 2rem;
  text-align: center;
  margin-top: 4rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export default function HomePage() {
  return (
    <Container>
      <Header>
        <Nav>
          <Logo>ANYWhere</Logo>

          <NavActions>
            <NavLink to="/products">
              Ver Cursos
            </NavLink>
            <SignUpButton to="/login ">
              Entrar / Cadastrar
            </SignUpButton>
          </NavActions>
        </Nav>
      </Header>

      <Main>
        <HeroSection>
          <HeroTitle>Transforme Seu Potencial em Resultado</HeroTitle>
          <HeroSubtitle>
            Cursos e mentorias desenvolvidos para impulsionar sua evolução na era da inteligência artificial
          </HeroSubtitle>
        </HeroSection>

        <SocialProofCarousel />

        <WelcomeContainer>
          <WelcomeText>
            O conhecimento certo muda destinos. Aqui, cada infoproduto foi criado para impulsionar sua evolução — seja pessoal, profissional ou financeira. 
            Não vendemos promessas, vendemos direção: ferramentas, técnicas e estratégias que transformam potencial em resultado.
          </WelcomeText>

          <WelcomeText>
            Vivemos uma era onde a tecnologia redefine o que é possível. Inteligência artificial, automação e novas formas de aprender estão abrindo caminhos 
            para quem decide agir agora. Essa é a hora de se adaptar, dominar novas habilidades e participar das transformações que moldam o futuro.
          </WelcomeText>

          <WelcomeText>
            Dê o primeiro passo hoje. Explore nossos cursos e descubra o poder de aprender com quem está à frente do tempo.  
            <strong> Entre agora e veja como o seu próximo nível pode começar aqui.</strong>
          </WelcomeText>
        </WelcomeContainer>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <CTAButton to="/products">
            Inicie sua mudança agora
          </CTAButton>
        </div>
      </Main>

      <Footer>
        <FooterContent>
          <p>&copy; 2025 AnyWhere. Todos os direitos reservados.</p>
        </FooterContent>
      </Footer>
    </Container>
  );
}