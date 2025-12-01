import React from 'react';
import styled from 'styled-components';
import { FiX, FiCheck, FiShoppingBag, FiCreditCard } from 'react-icons/fi';
import { Link } from 'react-router-dom';

import type { Product } from './ProductCard'; 

interface ProductDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
}

const Overlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 2000; /* Maior que tudo */
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: ${props => (props.$isOpen ? 1 : 0)};
  visibility: ${props => (props.$isOpen ? 'visible' : 'hidden')};
  transition: all 0.3s ease;
  padding: 1rem;
`;

const ModalContainer = styled.div<{ $isOpen: boolean }>`
  background: white;
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  border-radius: 20px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  display: flex;
  overflow: hidden;
  position: relative;
  transform: ${props => (props.$isOpen ? 'scale(1)' : 'scale(0.95)')};
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  
  @media (max-width: 768px) {
    flex-direction: column;
    overflow-y: auto;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s;
  
  &:hover {
    background: #F3F4F6;
    transform: rotate(90deg);
  }
`;

const ImageSection = styled.div`
  flex: 1;
  background: #6a6f7469;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const InfoSection = styled.div`
  flex: 1;
  padding: 3rem;
  display: flex;
  flex-direction: column;
`;

const CategoryBadge = styled.span`
  background: #EFF6FF;
  color: #2563EB;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.4rem 0.8rem;
  border-radius: 99px;
  align-self: flex-start;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 1rem 0;
  line-height: 1.2;
`;

const Description = styled.p`
  color: #4B5563;
  line-height: 1.6;
  font-size: 1rem;
  margin-bottom: 2rem;
  flex-grow: 1; /* Empurra o footer para baixo */
`;

const PriceTag = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 2rem;
  
  span {
    font-size: 1rem;
    color: #6B7280;
    font-weight: 400;
    margin-left: 0.5rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const ActionButton = styled.button<{ $variant: 'primary' | 'secondary' }>`
  flex: 1;
  padding: 1rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;

  background: ${props => props.$variant === 'primary' ? '#16A34A' : 'white'};
  color: ${props => props.$variant === 'primary' ? 'white' : '#1F2937'};
  border: ${props => props.$variant === 'primary' ? 'none' : '1px solid #E5E7EB'};

  &:hover {
    background: ${props => props.$variant === 'primary' ? '#15803D' : '#F9FAFB'};
    transform: translateY(-2px);
  }
`;

const LinkButton = styled(Link)`
  flex: 1;
  padding: 1rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  text-align: center;
  text-decoration: none;
  background: #2563EB;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;

  &:hover {
    background: #1D4ED8;
    transform: translateY(-2px);
  }
`;

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ 
  isOpen, 
  onClose, 
  product, 
  onAddToCart, 
  isInCart 
}) => {
  if (!product) return null;

  return (
    <Overlay $isOpen={isOpen} onClick={onClose}>
      <ModalContainer $isOpen={isOpen} onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <FiX size={20} />
        </CloseButton>

        <ImageSection>
            <ProductImage 
              src={`https://via.placeholder.com/600x800?text=${product.title.replace(/\s/g, '+')}`} 
              alt={product.title} 
            />
        </ImageSection>

        <InfoSection>
          <CategoryBadge>{product.category || 'Curso'}</CategoryBadge>
          
          <Title>{product.title}</Title>
          
          <Description>
            {product.description || 'Descrição detalhada do conteúdo programático, benefícios e resultados esperados deste curso.'}
          </Description>

          <PriceTag>
             {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
             <span>pagamento único</span>
          </PriceTag>

          <ButtonGroup>
            <ActionButton 
              $variant="secondary" 
              onClick={() => onAddToCart(product)}
            >
              {isInCart ? <><FiCheck /> Removido do Carrinho</> : <><FiShoppingBag /> Adicionar ao Carrinho</>}
            </ActionButton>
            
            <LinkButton to="/checkout">
               <FiCreditCard /> Comprar Agora
            </LinkButton>
          </ButtonGroup>

        </InfoSection>
      </ModalContainer>
    </Overlay>
  );
};