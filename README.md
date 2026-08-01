##ANYWHERE-CURSOS -> Platform Fake Plataform - for portfolio purposes 

Bem-vindo ao repositório da EvolveTech, uma plataforma moderna de marketplace para infoprodutos "High-Ticket", com foco em experiência do usuário (UX), segurança e entrega de conteúdo via streaming.

#🚀 Sobre o Projeto

Este projeto foi desenvolvido para resolver a lacuna entre a venda de cursos premium e a entrega da experiência de aprendizado. Diferente de áreas de membros genéricas, a EvolveTech foca em:

UX Imersiva: Design limpo e responsivo inspirado em plataformas.

Segurança Robusta: Integração nativa com RLS (Row Level Security) para proteção de conteúdo.

Performance: Arquitetura Single Page Application (SPA) desacoplada.

#🛠️ Tech Stack (Tecnologias)

A arquitetura foi escolhida para garantir escalabilidade, segurança e velocidade de desenvolvimento.

#Front-end

React (Vite): Core da aplicação, garantindo performance e build rápido.

TypeScript: Tipagem estática para segurança de código e manutenibilidade.

Styled-Components: Estilização modular (CSS-in-JS), permitindo temas dinâmicos e componentes isolados.

React Router Dom: Gerenciamento de rotas (Públicas vs Privadas).

#Back-end & BaaS (Backend as a Service)

Supabase:

PostgreSQL: Banco de dados relacional robusto.

Auth: Gerenciamento de usuários e sessões.

Storage: Armazenamento de avatares e assets estáticos.

RLS (Row Level Security): Camada de segurança que filtra dados diretamente no banco, impedindo acesso não autorizado às aulas.

Streaming & Integrações

Vimeo (oEmbed + Player): Hospedagem e streaming seguro dos vídeos (com restrição de domínio).

CacktoPay (Gateway): Processamento de pagamentos e webhooks para liberação automática de matrícula.

#⚙️ Arquitetura e Fluxo de Dados

1. Segurança de Conteúdo (The Gatekeeper Pattern)

O acesso às aulas não é protegido apenas pelo Front-end. Utilizamos políticas de RLS no PostgreSQL:

CREATE POLICY "Users can view lessons IF enrolled" ON public.lesson
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.enrollment e
    WHERE e.user_id = auth.uid() AND e.product_id = public.lesson.product_id
  )
);


Isso garante que, mesmo que alguém tente chamar a API manualmente, o banco retornará vazio se o usuário não tiver comprado o curso.

2. Fluxo de Compra (Checkout)

Usuário seleciona produto na Vitrine (ProductsPage).

Checkout realizado via Gateway (CacktoPay).

Webhook do Gateway aciona o Supabase.

Registro criado na tabela enrollment.

Acesso liberado instantaneamente na LessonPage.

#📦 Instalação e Setup

Pré-requisitos

Node.js (v18+)

Conta no Supabase

Conta no Vimeo (para hosting dos vídeos)

Passo a Passo

Clone o repositório:

git clone [https://github.com/seu-usuario/evolvetech-platform.git](https://github.com/seu-usuario/evolvetech-platform.git)
cd evolvetech-platform


#Instale as dependências:

npm install
Instale ícones essenciais
npm install react-icons styled-components react-router-dom @supabase/supabase-js


Configuração de Variáveis de Ambiente:
Crie um arquivo .env na raiz:

VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima


Rodar localmente:

npm run dev


#🚀 Deploy (Produção)

Este projeto está otimizado para deploy na Vercel ou Netlify.

Conecte seu repositório GitHub à Vercel.

Adicione as variáveis de ambiente (VITE_SUPABASE_URL, etc.) no painel da Vercel.

Configure o domínio customizado (via Registro.br) apontando os DNS para a Vercel.

📄 Licença

Desenvolvido como solução proprietária. Todos os direitos reservados.
