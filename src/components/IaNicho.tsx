import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

import { supabase } from '../lib/supabase';
import { ProductCard, type Product } from './ProductCard'; 

interface IaNichoProps {
  globalSearchTerm: string;
  cartItems: Product[];
  onToggleCart: (product: Product) => void;
  onOpenDetails: (prduct: Product) => void;
}

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const SubHeader = styled.p`
  color: #6B7280;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  font-weight: 500;
`;

function useDebounce(value: string, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export const IaNicho: React.FC<IaNichoProps> = ({ globalSearchTerm, cartItems, onToggleCart, onOpenDetails }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const debouncedSearchTerm = useDebounce(globalSearchTerm, 500);

  useEffect(() => {
    const fetchIaProducts = async () => {
      let query = supabase
        .from('product')
        .select('*')
        .eq('category', 'IA');

      if (debouncedSearchTerm) {
        
        setIsSearching(true);
        query = query.ilike('title', `%${debouncedSearchTerm}%`);
      } else {
       
        setIsSearching(false);
        query = query.order('created_at', { ascending: false }).limit(4);
      }

      const { data, error } = await query;

      if (error) console.error("Erro na busca por IA:", error);
      else if (data) {
        const formattedData = data.map(p => ({ ...p, price: Number(p.price) }));
        setProducts(formattedData);
      }
    };

    fetchIaProducts();
  }, [debouncedSearchTerm]);

  const isProductInCart = (id: number) => cartItems.some(item => item.id === id);

  return (
    <>
      {!isSearching && <SubHeader>🔥 Destaques e Lançamentos em IA</SubHeader>}
      {isSearching && <SubHeader>🔍 Resultados para "{globalSearchTerm}"</SubHeader>}

      <ProductsGrid>
        {products.length > 0 ? (
          products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              selected={isProductInCart(product.id)}
              onToggle={onToggleCart}
              onOpenDetails={onOpenDetails}
            />
          ))
        ) : (
          <p style={{ color: '#6B7280' }}>
            {isSearching ? 'Nenhum produto encontrado.' : 'Carregando destaques...'}
          </p>
        )}
      </ProductsGrid>
    </>
  );
};