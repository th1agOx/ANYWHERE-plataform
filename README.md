# 📚 Anywhere — Plataforma de Cursos (Projeto de Portfólio)

> **Case study pessoal** desenvolvido para demonstrar arquitetura, boas práticas de segurança e integração de serviços em uma plataforma de marketplace de infoprodutos. Não é um produto em produção nem uma empresa real — todo o cenário de negócio (marca, fluxo de vendas, gateway de pagamento) foi construído como simulação para fins de estudo e portfólio.

![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)
![Status](https://img.shields.io/badge/status-portfólio-blue)

---

## 🚀 Sobre o Projeto

O **Anywhere** é um projeto pessoal criado para explorar a experiência completa de uma plataforma de venda e entrega de infoprodutos "high-ticket" — do checkout à liberação de conteúdo protegido.

O objetivo não foi apenas montar uma área de membros genérica, mas simular os desafios reais desse tipo de produto:

- **UX imersiva** — design limpo e responsivo, inspirado em plataformas de streaming.
- **Segurança de conteúdo** — controle de acesso a nível de banco de dados, não apenas no front-end.
- **Arquitetura desacoplada** — SPA consumindo um BaaS (Backend as a Service), simulando um cenário de produção real.

## 🛠️ Stack Utilizada

### Front-end
| Tecnologia | Uso |
|---|---|
| React (Vite) | Core da aplicação, build rápido e performático |
| TypeScript | Tipagem estática para segurança e manutenibilidade |
| Styled-Components | Estilização modular (CSS-in-JS), temas e componentes isolados |
| React Router Dom | Gerenciamento de rotas públicas e privadas |

### Back-end & BaaS
| Serviço | Uso |
|---|---|
| Supabase (PostgreSQL) | Banco de dados relacional |
| Supabase Auth | Gerenciamento de usuários e sessões |
| Supabase Storage | Armazenamento de avatares e assets estáticos |
| RLS (Row Level Security) | Camada de segurança que filtra dados diretamente no banco |

### Streaming & Integrações (simuladas)
| Serviço | Uso |
|---|---|
| Vimeo (oEmbed + Player) | Hospedagem e streaming de vídeo com restrição de domínio |
| Gateway de pagamento | Exemplo de integração de checkout via webhook para liberação de matrícula |

> As integrações de pagamento e streaming acima foram implementadas como **exemplo de arquitetura de integração**, sem processamento real de transações ou hospedagem de conteúdo pago.

## ⚙️ Arquitetura e Fluxo de Dados

### 1. Segurança de Conteúdo (Gatekeeper Pattern)

O acesso às aulas não depende apenas do front-end. As políticas de **RLS** no PostgreSQL garantem o controle diretamente no banco:

```sql
CREATE POLICY "Users can view lessons IF enrolled" ON public.lesson
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.enrollment e
    WHERE e.user_id = auth.uid() AND e.product_id = public.lesson.product_id
  )
);
```

Mesmo que alguém tente chamar a API diretamente, o banco retorna vazio caso o usuário não tenha matrícula ativa.

### 2. Fluxo de Compra (Checkout)

1. Usuário seleciona o produto na vitrine (`ProductsPage`).
2. Checkout simulado via gateway de pagamento.
3. Webhook do gateway aciona o Supabase.
4. Registro criado na tabela `enrollment`.
5. Acesso liberado instantaneamente na `LessonPage`.

## 📦 Instalação e Setup

### Pré-requisitos

- Node.js (v18+)
- Conta no Supabase (para rodar o back-end)
- Conta no Vimeo (opcional, para testar o player de vídeo)

### Passo a passo

```bash
# Clone o repositório
git clone https://github.com/th1agOx/ANYWHERE-plataform.git
cd ANYWHERE-plataform

# Instale as dependências
npm install

# Instale as dependências específicas do projeto
npm install react-icons styled-components react-router-dom @supabase/supabase-js
```

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
```

Rode o projeto localmente:

```bash
npm run dev
```

## 🚀 Deploy

O projeto está preparado para deploy em plataformas como **Vercel** ou **Netlify**:

1. Conecte o repositório GitHub à plataforma escolhida.
2. Configure as variáveis de ambiente (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) no painel do serviço.
3. Publique o build gerado pelo Vite.

## 📄 Licença

Projeto desenvolvido para fins de **estudo e portfólio pessoal**. Sinta-se à vontade para explorar o código como referência de arquitetura.
