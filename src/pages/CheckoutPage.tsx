import { styled } from "styled-components";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface CartItem {
  id: number;
  title: string;
  price: number;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  number: string;
  complement: string;
  city: string;
  state: string;
  zipCode: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardName: string;
}

interface FormGroupProps {
  fullWidth?: boolean;
}

// Styled Components

const CheckoutContainer = styled.div`
  min-height: 100vh;
  background-color: #f9f9f9;
  font-family: 'Poppins', sans-serif;
  padding: 2rem;
`;

const Header = styled.header`
  max-width: 1000px;
  margin: 0 auto 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BackButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #1e90ff;
  text-decoration: none;
  font-weight: 500;
  
  &:hover {
    color: #1a75d2;
  }
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e90ff;
  margin: 0;
`;

const MainContent = styled.main`
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormSection = styled.section`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 1.5rem 0;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0f0f0;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div <FormGroupProps>`
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;
  
  ${props => props.fullWidth && `
    grid-column: 1 / -1;
  `}
`;

const Label = styled.label`
  font-weight: 500;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #1e90ff;
  }
  
  &:invalid {
    border-color: #ef4444;
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  
  &:focus {
    outline: none;
    border-color: #1e90ff;
  }
`;

const PaymentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const SummarySection = styled.section`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  height: fit-content;
  position: sticky;
  top: 2rem;
`;

const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #f0f0f0;
`;

const ItemName = styled.span`
  color: #1a1a1a;
  font-weight: 500;
`;

const ItemPrice = styled.span`
  color: #1e90ff;
  font-weight: 600;
`;

const Total = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 0 0;
  margin-top: 1rem;
  border-top: 2px solid #f0f0f0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1a1a1a;
`;

const SubmitButton = styled.button`
  width: 100%;
  background: #16a34a;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
  
  &:hover:not(:disabled) {
    background: #15803d;
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
  }
`;

const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const SuccessMessage = styled.div`
  background: #dcfce7;
  color: #166534;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  margin-top: 1rem;
  font-weight: 500;
`;

const ErrorMessage = styled.div`
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 0.25rem;
`;

export default function CheckoutPage() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
  
    const mockCartItems = [
      { id: 1, title: "Domine o ChatGPT e GPT-4", price: 297.00 },
      { id: 2, title: "Python para IA e Data Science", price: 497.00 },
      { id: 4, title: "Prompt Engineering Avançado", price: 197.00 }
    ];

    const [formData, setFormData] = useState<FormData>({
      // Personal Info
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      
      // Address
      street: '',
      number: '',
      complement: '',
      city: '',
      state: '',
      zipCode: '',
      
      // Payment
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardName: ''
    });
    
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

    const total = mockCartItems.reduce((sum, item) => sum + item.price, 0);

    const handleInputChange = (field: keyof FormData, value: string) => {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
      
      // Clear error when user starts typing
      if (errors[field]) {
        setErrors(prev => ({
          ...prev,
          [field]: ''
        }));
      }
    };

    const validateForm = () => {
      const newErrors: Partial<Record<keyof FormData, string>> = {};
      
      // Required fields validation
      const requiredFields: (keyof FormData)[] = [
        'firstName', 'lastName', 'email', 'phone',
        'street', 'number', 'city', 'state', 'zipCode',
        'cardNumber', 'expiryDate', 'cvv', 'cardName'
      ];
      
      requiredFields.forEach(field => {
        if (!formData[field].trim()) {
          newErrors[field] = 'Este campo é obrigatório';
        }
      });
      
      // Email validation
      if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email inválido';
      }
      
      // Card number validation (basic)
      if (formData.cardNumber && formData.cardNumber.replace(/\s/g, '').length !== 16) {
        newErrors.cardNumber = 'Número do cartão deve ter 16 dígitos';
      }
      
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      
      if (!validateForm()) {
        return;
      }
      
      setIsLoading(true);
      
      // Simulate API call
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSuccess(true);
        
        // Redirect after success
        setTimeout(() => {
          navigate('/success');
        }, 2000);
      } catch (error) {
        console.error('Checkout error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    useEffect(() => {
      // Basic real-time validation
      validateForm();
    }, [formData]);

    return (
      <CheckoutContainer>
        <Header>
          <BackButton to="/products">
            ← Voltar ao carrinho
          </BackButton>
          <Logo>EvolveTech</Logo>
          <div></div> {/* Spacer for flex alignment */}
        </Header>

        <form onSubmit={handleSubmit}>
          <MainContent>
            <div>
              <FormSection style={{ marginBottom: '2rem' }}>
                <SectionTitle>Informações Pessoais</SectionTitle>
                <FormGrid>
                  <FormGroup> 
                    <Label htmlFor="firstName">Nome *</Label>
                    <Input
                      id="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      required
                    />
                    {errors.firstName && <ErrorMessage>{errors.firstName}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="lastName">Sobrenome *</Label>
                    <Input
                      id="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      required
                    />
                    {errors.lastName && <ErrorMessage>{errors.lastName}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup fullWidth>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                    {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup fullWidth>
                    <Label htmlFor="phone">Telefone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      required
                    />
                    {errors.phone && <ErrorMessage>{errors.phone}</ErrorMessage>}
                  </FormGroup>
                </FormGrid>
              </FormSection>

              <FormSection style={{ marginBottom: '2rem' }}>
                <SectionTitle>Endereço de Entrega</SectionTitle>
                <FormGrid>
                  <FormGroup fullWidth>
                    <Label htmlFor="street">Rua *</Label>
                    <Input
                      id="street"
                      type="text"
                      value={formData.street}
                      onChange={(e) => handleInputChange('street', e.target.value)}
                      required
                    />
                    {errors.street && <ErrorMessage>{errors.street}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="number">Número *</Label>
                    <Input
                      id="number"
                      type="text"
                      value={formData.number}
                      onChange={(e) => handleInputChange('number', e.target.value)}
                      required
                    />
                    {errors.number && <ErrorMessage>{errors.number}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="complement">Complemento</Label>
                    <Input
                      id="complement"
                      type="text"
                      value={formData.complement}
                      onChange={(e) => handleInputChange('complement', e.target.value)}
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="city">Cidade *</Label>
                    <Input
                      id="city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      required
                    />
                    {errors.city && <ErrorMessage>{errors.city}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="state">Estado *</Label>
                    <Select
                      id="state"
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      required
                    >
                      <option value="">Selecione</option>
                      <option value="SP">São Paulo</option>
                      <option value="RJ">Rio de Janeiro</option>
                      <option value="MG">Minas Gerais</option>
                      <option value="RS">Rio Grande do Sul</option>
                    </Select>
                    {errors.state && <ErrorMessage>{errors.state}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="zipCode">CEP *</Label>
                    <Input
                      id="zipCode"
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => handleInputChange('zipCode', e.target.value)}
                      required
                    />
                    {errors.zipCode && <ErrorMessage>{errors.zipCode}</ErrorMessage>}
                  </FormGroup>
                </FormGrid>
              </FormSection>

              <FormSection>
                <SectionTitle>Pagamento</SectionTitle>
                <FormGrid>
                  <FormGroup fullWidth>
                    <Label htmlFor="cardName">Nome no Cartão *</Label>
                    <Input
                      id="cardName"
                      type="text"
                      value={formData.cardName}
                      onChange={(e) => handleInputChange('cardName', e.target.value)}
                      required
                    />
                    {errors.cardName && <ErrorMessage>{errors.cardName}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup fullWidth>
                    <Label htmlFor="cardNumber">Número do Cartão *</Label>
                    <Input
                      id="cardNumber"
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                      required
                    />
                    {errors.cardNumber && <ErrorMessage>{errors.cardNumber}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="expiryDate">Validade *</Label>
                    <Input
                      id="expiryDate"
                      type="text"
                      placeholder="MM/AA"
                      value={formData.expiryDate}
                      onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                      required
                    />
                    {errors.expiryDate && <ErrorMessage>{errors.expiryDate}</ErrorMessage>}
                  </FormGroup>
                  
                  <FormGroup>
                    <Label htmlFor="cvv">CVV *</Label>
                    <Input
                      id="cvv"
                      type="text"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={(e) => handleInputChange('cvv', e.target.value)}
                      required
                    />
                    {errors.cvv && <ErrorMessage>{errors.cvv}</ErrorMessage>}
                  </FormGroup>
                </FormGrid>
              </FormSection>
            </div>

            <SummarySection>
              <SectionTitle>Resumo do Pedido</SectionTitle>
              
              {mockCartItems.map(item => (
                <OrderItem key={item.id}>
                  <ItemName>{item.title}</ItemName>
                  <ItemPrice>
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(item.price)}
                  </ItemPrice>
                </OrderItem>
              ))}
              
              <Total>
                <span>Total:</span>
                <span>
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  }).format(total)}
                </span>
              </Total>

              <SubmitButton 
                type="submit" 
                disabled={isLoading || isSuccess}
              >
                {isLoading ? (
                  <>
                    <Spinner />
                    Processando...
                  </>
                ) : isSuccess ? (
                  '✓ Compra Realizada!'
                ) : (
                  'Finalizar Compra'
                )}
              </SubmitButton>

              {isSuccess && (
                <SuccessMessage>
                  Pagamento processado com sucesso! Redirecionando...
                </SuccessMessage>
              )}
            </SummarySection>
          </MainContent>
        </form>
      </CheckoutContainer>
    );
}