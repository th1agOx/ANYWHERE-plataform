import { styled } from "styled-components";
import { useState } from "react";
import { Link } from "react-router-dom";

import { FiSearch, FiShoppingCart } from "react-icons/fi";

import { ProfileDropdown } from "../components/ProfileDropdown";
import { IaNicho } from "../components/IaNicho";
import { DevNicho } from "../components/DevNicho";
import type { Product } from "../components/ProductCard";
import { ProductDetailsModal } from "../components/ProductDetailsModal";

interface OverlayProps {
  isVisible: boolean;
}

interface CartPanelProps {
  isOpen: boolean;
}

const PageContainer = styled.div`
  display: flex;
  flex-direction: column; /* Garante fluxo vertical */
  min-height: 100vh;
  background-color: #F9FAFB;
  font-family: 'Poppins', sans-serif;
`;

const Header = styled.header`
  height: 70px;
  padding: 0 2rem;
  background: white;
  border-bottom: 1px solid #E5E7EB;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  /* Z-index ajustado: Alto, mas menor que o carrinho */
  z-index: 50; 
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem; /* Espaço entre Logo e Nav */
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 800;
  color: #2563EB; /* Azul primário */
  text-decoration: none;
  letter-spacing: -0.5px;
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 2rem;

  a {
    color: #4B5563;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.95rem;
    transition: color 0.2s;

    &:hover {
      color: #111827;
    }
    
    &.active {
      color: #2563EB;
    }
  }
`;

const MainContent = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding-bottom: 4rem;
`;

const SearchWrapper = styled.div`
  display: flex;
  justify-content: center;
  padding: 2rem 0;
  margin-bottom: 1rem;
`;

const SearchContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 500px; /* Limita a largura para ficar minimalista */
`;

const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9CA3AF;
  font-size: 1.2rem;
`;

const MinimalInput = styled.input`
  width: 100%;
  padding: 0.8rem 1rem 0.8rem 3rem; /* Espaço para o ícone */
  font-size: 0.95rem;
  border: 1px solid #E5E7EB;
  border-radius: 99px; /* Pill shape */
  background-color: white;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.02);

  &:focus {
    outline: none;
    border-color: #3B82F6;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.1);
    width: 100%; /* Pode animar a largura se quiser */
  }

  &::placeholder {
    color: #9CA3AF;
  }
`;

const NichoSection = styled.section<{ bgColor: string; borderColor?: string; }>`
  padding: 3rem 2rem;
  margin-bottom: 1rem;
  border-radius: 16px; /* Seções arredondadas ficam mais modernas */
  background-color: ${props => props.bgColor};
  border: 1px solid ${props => props.borderColor || 'transparent'};
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 1.5rem 0;
  letter-spacing: -0.5px;
`;

const CartButtonIcon = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  position: relative;
  color: #4B5563;
  padding: 8px;
  border-radius: 50%;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #F3F4F6;
    color: #111827;
  }
`;

const Badge = styled.span`
  position: absolute;
  top: 0;
  right: 0;
  background: #EF4444;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
`;

const CartPanel = styled.div <CartPanelProps>`
  position: fixed;
  top: 0;
  right: ${props => props.isOpen ? '0' : '-450px'}; /* Esconde totalmente */
  width: 400px;
  height: 100vh;
  background: white;
  box-shadow: -10px 0 30px rgba(0,0,0,0.1);
  padding: 2rem;
  transition: right 0.35s cubic-bezier(0.16, 1, 0.3, 1); /* Animação suave */
  
  /* Z-INDEX CRÍTICO: Maior que Header (50) e Overlay (999) */
  z-index: 1002; 
  
  display: flex;
  flex-direction: column;
`;

const CartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #E5E7EB;
`;

const CartTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #111827;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
  color: #9CA3AF;
  &:hover { color: #111827; }
`;

const CartItemsContainer = styled.div`
  flex: 1;
  overflow-y: auto;
`;

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #F3F4F6;
`;

const ItemInfo = styled.div` flex: 1; `;

const ItemName = styled.p`
  font-weight: 500;
  color: #111827;
  margin: 0 0 0.25rem 0;
`;

const ItemPrice = styled.p`
  color: #2563EB;
  font-weight: 600;
  margin: 0;
`;

const RemoveButton = styled.button`
  background: none;
  color: #EF4444;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  &:hover { text-decoration: underline; }
`;

const CartFooter = styled.div`
  margin-top: auto;
  padding-top: 1.5rem;
  border-top: 1px solid #E5E7EB;
`;

const TotalText = styled.p`
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const CheckoutButton = styled(Link)`
  display: block;
  width: 100%;
  background: #16A34A;
  color: white;
  text-align: center;
  padding: 1rem;
  border-radius: 99px; /* Botão arredondado moderno */
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.2s, background-color 0.2s;
  
  &:hover {
    background: #15803D;
    transform: translateY(-2px);
  }
`;

const Overlay = styled.div <OverlayProps>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.4);
  backdrop-filter: blur(2px); /* Efeito blur elegante */
  
  /* Z-INDEX: Entre Header e Carrinho */
  z-index: 1001; 
  
  display: ${props => props.isVisible ? 'block' : 'none'};
`;

export default function ProductsPage() {
  
  const [searchTerm, setSearchTerm] = useState('');
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleToggleCart = (product: Product) => {
    const isInCart = cartItems.some(item => item.id === product.id);
    if (isInCart) {
      setCartItems(prev => prev.filter(item => item.id !== product.id));
    } else {
      setCartItems(prev => [...prev, product]);
      setIsCartOpen(true); 
    }
  };

  const handleRemoveFromCart = (productId: number) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const handleCardClick = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <PageContainer>
      <Header>
        <HeaderLeft>
          <Logo to="/">ANYWhere</Logo>
          <NavLinks>
            <Link to="/products" className="active">Catálogo</Link>
            <Link to="/my-enrollments">Meus Cursos</Link>
            <Link to="#">Mentoria</Link>
          </NavLinks>
        </HeaderLeft>
        
        <HeaderRight>
          {/* Botão do Carrinho Isolado */}
          <CartButtonIcon onClick={() => setIsCartOpen(true)}>
            <FiShoppingCart size={22} />
            {cartItems.length > 0 && <Badge>{cartItems.length}</Badge>}
          </CartButtonIcon>
          
          <div style={{ height: '24px', width: '1px', background: '#E5E7EB' }}></div>
          
          <ProfileDropdown />
        </HeaderRight>
      </Header>  

      <MainContent>
       
        <SearchWrapper>
          <SearchContainer>
             <SearchIcon />
             <MinimalInput 
                type="text" 
                placeholder="Busque por IA, Python, Automação..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
             />
          </SearchContainer>
        </SearchWrapper>
        
        <NichoSection bgColor="white" borderColor="#F3F4F6">
            <SectionTitle>Inteligência Artificial</SectionTitle>
            <IaNicho 
              globalSearchTerm={searchTerm} 
              cartItems={cartItems}
              onToggleCart={handleToggleCart}
              onOpenDetails={handleCardClick}
            />
        </NichoSection>

        <NichoSection bgColor="#FFFDFB" borderColor="#FFF7ED">
            <SectionTitle>Desenvolvimento</SectionTitle>
            <DevNicho 
              globalSearchTerm={searchTerm} 
              cartItems={cartItems}
              onToggleCart={handleToggleCart}
              onOpenDetails={handleCardClick}
            />
        </NichoSection>

        <NichoSection bgColor="#FEF2F2" borderColor="#FEE2E2">
            <SectionTitle>Master Classes</SectionTitle>
            <p style={{ color: '#991B1B' }}>Exclusivo para membros elite. (em breve)</p>
        </NichoSection>

      </MainContent>
    
      <Overlay 
          isVisible={isCartOpen} 
          onClick={() => setIsCartOpen(false)} 
      />

      <CartPanel isOpen={isCartOpen}>
          <CartHeader>
            <CartTitle>Seu Carrinho</CartTitle>
            <CloseButton onClick={() => setIsCartOpen(false)}>×</CloseButton>
          </CartHeader>

          <CartItemsContainer>
            {cartItems.length === 0 ? (
              <div style={{ textAlign: 'center', marginTop: '4rem', color: '#9CA3AF' }}>
                <FiShoppingCart size={40} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>Seu carrinho está vazio.</p>
              </div>
            ) : (
              cartItems.map(item => (
                <CartItem key={item.id}>
                  <ItemInfo>
                    <ItemName>{item.title}</ItemName>
                    <ItemPrice>
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      }).format(item.price)}
                    </ItemPrice>
                  </ItemInfo>
                  <RemoveButton onClick={() => handleRemoveFromCart(item.id)}>
                    Remover
                  </RemoveButton>
                </CartItem>
              ))
            )}
          </CartItemsContainer>

          {cartItems.length > 0 && (
            <CartFooter>
              <TotalText>
                <span>Total</span>
                <span>
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  }).format(total)}
                </span>
              </TotalText>
              <CheckoutButton to="/checkout">
                Finalizar Compra
              </CheckoutButton>
            </CartFooter>
          )}
      </CartPanel>

      <ProductDetailsModal 
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
        onAddToCart={(p) => {
           handleToggleCart(p); 
        }}
        isInCart={selectedProduct ? cartItems.some(item => item.id === selectedProduct.id) : false}
      />

    </PageContainer>
  );
}
