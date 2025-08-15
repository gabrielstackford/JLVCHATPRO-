# JLV Chat Pro

## Sobre o Projeto

JLV Chat Pro é uma aplicação de chat moderna e responsiva desenvolvida pela Axion AI. Baseada em Bootstrap 5, esta aplicação oferece uma interface de usuário intuitiva para comunicação em tempo real.

## Características

- Interface de usuário moderna e responsiva
- Suporte a mensagens de texto, imagens e arquivos
- Gerenciamento de contatos e grupos
- Emojis integrados
- Temas claro e escuro
- Layout totalmente responsivo para dispositivos móveis e desktop
- Construído com Bootstrap 5

## Tecnologias Utilizadas

- HTML5, CSS3, JavaScript
- Bootstrap 5.3.0
- Gulp (sistema de build)
- SASS/SCSS para estilização
- Bibliotecas:
  - Swiper
  - Simplebar
  - Emoji Picker
  - GLightbox
  - Node Waves

## Requisitos

- Node.js (versão recomendada: 14.x ou superior)
- NPM (gerenciador de pacotes do Node)

## Instalação

1. Clone o repositório ou extraia os arquivos do projeto
2. Navegue até a pasta do projeto via terminal
3. Execute o comando para instalar as dependências:

```bash
npm install
```

## Desenvolvimento

Para iniciar o servidor de desenvolvimento com recarga automática:

```bash
gulp
```

Este comando irá:
- Compilar os arquivos SCSS para CSS
- Minificar CSS e JavaScript
- Iniciar um servidor local com BrowserSync
- Observar alterações nos arquivos e recarregar automaticamente

## Estrutura do Projeto

- `src/` - Arquivos fonte do projeto
  - `assets/` - Recursos estáticos (CSS, JS, imagens, etc.)
  - `partials/` - Componentes HTML reutilizáveis
  - Arquivos HTML principais
- `dist/` - Arquivos compilados e otimizados para produção

## Personalização

O projeto utiliza SCSS para estilização, facilitando a personalização. Os arquivos principais de estilo estão localizados em `src/assets/scss/`.

## Suporte

A Axion AI oferece suporte para questões relacionadas ao projeto. Entre em contato através do email support@axionai.com para obter assistência.

## Licença

Este projeto é licenciado e distribuído pela Axion AI. Todos os direitos reservados.