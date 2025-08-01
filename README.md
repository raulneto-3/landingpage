# Landing Page de Artista

Uma landing page moderna e responsiva para artistas, construída com Next.js 15, React 19 e TailwindCSS.

## 🎵 Sobre o Projeto

Este projeto é uma landing page completa para artistas musicais, apresentando:

- **Seção Hero** - Apresentação principal do artista
- **Biografia** - História e informações sobre o artista
- **Galeria** - Fotos e momentos especiais
- **Próximos Trabalhos** - Lançamentos e projetos futuros
- **Redes Sociais** - Links para plataformas sociais
- **Contato** - Formulário de contato e informações

## 🚀 Tecnologias Utilizadas

- **Next.js 15** - Framework React com App Router
- **React 19** - Biblioteca para construção de interfaces
- **TypeScript** - Tipagem estática para JavaScript
- **TailwindCSS** - Framework CSS utilitário
- **Shadcn/ui** - Componentes de UI modernos
- **Radix UI** - Componentes primitivos acessíveis
- **Lucide React** - Ícones modernos
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de esquemas
- **Next Themes** - Suporte a tema escuro/claro

## 📁 Estrutura do Projeto

```
├── app/                    # App Router do Next.js
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/            # Componentes React
│   ├── ui/               # Componentes de UI (Shadcn)
│   ├── hero-section.tsx  # Seção principal
│   ├── biography-section.tsx
│   ├── gallery-section.tsx
│   ├── contact-section.tsx
│   └── ...
├── hooks/                # Custom hooks
├── informations/         # Dados JSON do artista
│   ├── artist-info.json
│   ├── gallery.json
│   ├── social-links.json
│   └── upcoming-works.json
├── lib/                  # Utilitários
└── public/              # Arquivos estáticos
```

## ⚙️ Configuração

### Informações do Artista

Edite os arquivos JSON em `/informations/` para personalizar:

- **artist-info.json** - Informações básicas do artista
- **gallery.json** - Imagens da galeria
- **social-links.json** - Links das redes sociais
- **upcoming-works.json** - Próximos trabalhos e lançamentos

### Personalização de Tema

O projeto suporta tema claro e escuro automaticamente. Para personalizar cores e estilos, edite:

- `app/globals.css` - Variáveis CSS customizadas
- `tailwind.config.js` - Configurações do TailwindCSS

## 🎨 Componentes

O projeto utiliza componentes do Shadcn/ui, todos localizados em `/components/ui/`. Principais componentes:

- Button, Card, Dialog
- Accordion, Carousel
- Form, Input, Textarea
- Toast, Avatar, Badge
- E muitos outros...

## 📱 Responsividade

A landing page é totalmente responsiva e otimizada para:

- Desktop (1920px+)
- Tablet (768px - 1919px)
- Mobile (320px - 767px)

## 🔧 Desenvolvimento

Para adicionar novos componentes do Shadcn/ui:

```bash
npx shadcn@latest add <component-name>
```

Para adicionar novas seções, crie componentes em `/components/` e importe no `page.tsx`.

