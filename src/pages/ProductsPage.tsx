import { styled } from "styled-components";
import { UserDropdown } from "../components/UserDropdown";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
}

//@ts-ignore
interface User {
  name: string;
  avatar: string;
}

interface OverlayProps {
  isVisible: boolean;
}

interface ProductCardProps {
  selected: boolean;
}

interface CartPanelProps {
  isOpen: boolean;
}

interface OverlayProps {
  isVisible: boolean;
}
// Styled Components

const PageContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #F9FAFB;
  font-family: 'Poppins', sans-serif;
`;

const Header = styled.header`
  padding: 1rem 2rem;
  background: white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 10;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.primary};
  text-decoration: none;
`;

const MainContent = styled.main`
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const MainHeader = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin: 0;
`;
const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const ProductCard = styled.div <ProductCardProps>`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  border: 2px solid ${props => props.selected ? '#2563EB' : 'transparent'};
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const ProductTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
  margin: 0 0 0.5rem 0;
`;

const ProductPrice = styled.p`
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563EB;
  margin: 0;
`;

const CartPanel = styled.div <CartPanelProps>`
  position: fixed;
  top: 0;
  right: ${props => props.isOpen ? '0' : '-400px'};
  width: 380px;
  height: 100vh;
  background: white;
  box-shadow: -4px 0 16px rgba(0,0,0,0.1);
  padding: 2rem;
  transition: right 0.3s ease;
  z-index: 1001;
  overflow-y: auto;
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
  font-size: 1.5rem;
  cursor: pointer;
  color: #6B7280;
  
  &:hover {
    color: #111827;
  }
`;

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #E5E7EB;
`;

const ItemInfo = styled.div`
  flex: 1;
`;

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
  background: #EF4444;
  color: white;
  border: none;
  padding: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  
  &:hover {
    background: #DC2626;
  }
`;

const CartTotal = styled.div`
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 2px solid #E5E7EB;
`;

const TotalText = styled.p`
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  display: flex;
  justify-content: space-between;
`;

const CheckoutButton = styled(Link)`
  display: block;
  width: 100%;
  background: #16A34A;
  color: white;
  text-align: center;
  padding: 1rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  margin-top: 1rem;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #15803D;
  }
`;

const Overlay = styled.div <OverlayProps>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  z-index: 999;
  display: ${props => props.isVisible ? 'block' : 'none'};
`;

export default function ProductsPage() {
  
const [ products, setProducts ] = useState<Product[]>([]);

useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products?offset=0&limit=6")
      .then(response => response.json())
      .then((data: Product[]) => {
        setProducts(data);
      })
      .catch(error => {
        console.error("Falha na busca do produto ->", error);
      });
  }, []);
  
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user] = useState({
    name: "Alex Silva",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  });

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => [...prev, product]);
  };

  const handleRemoveFromCart = (productId: number) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const isProductInCart = (productId: number) => {
    return cartItems.some(item => item.id === productId);
  };

  return (
    <PageContainer>
      <Header>
        <Logo to="/">EvolveTech</Logo>
        <UserDropdown />
      </Header>  

      <MainContent>
        <MainHeader>
          <Title>Nossos Cursos</Title>
          <CartButton onClick={() => setIsCartOpen(true)}>
            Carrinho
            {cartItems.length > 0 && <CartCount>{cartItems.length}</CartCount>}
          </CartButton>
        </MainHeader>

        <ProductsGrid>
          {/* 5. Faça o map nos produtos vindos da API */}
          {products.map(product => (
            <ProductCard
              key={product.id}
              selected={isProductInCart(product.id)}
              onClick={() => isProductInCart(product.id) 
                ? handleRemoveFromCart(product.id)
                
                : handleAddToCart(product) 
              }
            >
              {/* Use a primeira imagem do array */}
              <ProductImage src={product.images[0]} alt={product.title} />
              <ProductTitle>{product.title}</ProductTitle>
              <ProductPrice>
                {new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                }).format(product.price)}
              </ProductPrice>
              <p style={{ 
                color: isProductInCart(product.id) ? '#16A34A' : '#6B7280',
                fontSize: '0.875rem',
                marginTop: '0.5rem'
              }}>
                {isProductInCart(product.id) ? '✓ No carrinho' : 'Clique para adicionar'}
              </p>
            </ProductCard>
          ))}
        </ProductsGrid>
      </MainContent>
    
      <CartPanel isOpen={isCartOpen}>
          <CartHeader>
            <CartTitle>Seu Carrinho</CartTitle>
            <CloseButton onClick={() => setIsCartOpen(false)}>×</CloseButton>
          </CartHeader>

          {cartItems.length === 0 ? (
            <p style={{ color: '#6B7280', textAlign: 'center' }}>
              Seu carrinho está vazio
            </p>
          ) : (
            <>
              {cartItems.map(item => (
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
              ))}

              <CartTotal>
                <TotalText>
                  <span>Total:</span>
                  <span>
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(total)}
                  </span>
                </TotalText>
              </CartTotal>

              <CheckoutButton to="/checkout">
                Finalizar Compra
              </CheckoutButton>
            </>
          )}
      </CartPanel>

      <Overlay 
          isVisible={isCartOpen} 
          onClick={() => setIsCartOpen(false)} 
      />
    </PageContainer>
  );
}