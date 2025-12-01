import React, { useState, useEffect } from 'react';
import styled from "styled-components";

export interface Product {
  id: number;
  title: string;
  description: string | null;
  price: number; 
  vimeo_id: string | null; 
  category: string | null;
}

interface ProductCardProps {
  product: Product;
  selected: boolean;
  onToggle: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

const CardContainer = styled.div<{ selected: boolean }>`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  border: 2px solid ${props => props.selected ? '#2563EB' : 'transparent'};
  cursor: pointer;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
`;

const ThumbnailContainer = styled.div`
  width: 100%;
  height: 180px;
  background-color: #E5E7EB; /* Cor de fundo enquanto carrega */
  border-radius: 8px;
  margin-bottom: 1rem;
  overflow: hidden;
  position: relative;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;

  /* Efeito de zoom suave ao passar o mouse no card */
  ${CardContainer}:hover & {
    transform: scale(1.05);
  }
`;

const ProductTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 600;
  color: #111827;
  margin: 0 0 0.5rem 0;
  /* Limita a 2 linhas para não quebrar o layout */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ProductPrice = styled.p`
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563EB;
  margin: auto 0 0 0; /* Empurra para o rodapé do card */
`;

const StatusText = styled.p<{ selected: boolean }>`
  color: ${props => props.selected ? '#16A34A' : '#6B7280'};
  font-weight: 500;
  font-size: 0.875rem;
  margin-top: 0.5rem;
`;

export const ProductCard: React.FC<ProductCardProps> = ({ product, selected, onToggle, onOpenDetails }) => {
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);

  //oEmbed: Pega o ID do banco e busca a imagem no Vimeo
  useEffect(() => {
    const fetchVimeoThumbnail = async () => {
      if (product.vimeo_id) return ;

      try {
        const response = await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${product.vimeo_id}`);
        const data = await response.json();

        setThumbnailUrl(data.thumbnail_url);
      } catch (error) {
        console.error('Erro ao buscar thumbnail do Vimeo:', error);
        
      }
    };

    fetchVimeoThumbnail();
  } , [product.vimeo_id]);

  return (
    <CardContainer 
      selected={selected} 
      onClick={() => onOpenDetails(product)} // Clicar no card abre o Modal 
    > 

      <ThumbnailContainer>
        {thumbnailUrl ? (
          <ProductImage src={thumbnailUrl} alt={product.title} />
        ) : (
          <ProductImage 
            src={`https://via.placeholder.com/300x200?text=${product.title.replace(/\s/g, '+')}`} 
            alt="Carregando..." 
          />
        )}
      </ThumbnailContainer>
        
      <ProductTitle>{product.title}</ProductTitle>

      <ProductPrice>
        {new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        }).format(product.price)}
      </ProductPrice>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
        <StatusText selected={selected}>
          {selected ? '✓ No carrinho' : ''}
        </StatusText>

        <button 
          onClick={(e) => {
            e.stopPropagation(); // Evita abrir o modal
            onToggle(product);
          }}
          style={{
            background: selected ? '#EF4444' : '#E5E7EB',
            color: selected ? 'white' : '#374151',
            border: 'none',
            borderRadius: '6px',
            padding: '4px 12px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 600
          }}
        >
          {selected ? 'Remover' : 'Adicionar'}
        </button>
      </div>
    </CardContainer>
  );
};