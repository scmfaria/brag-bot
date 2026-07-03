# Brag-Bot | AI Career Assistant

O **Brag-Bot** é um assistente inteligente baseado em Inteligência Artificial desenvolvido para ajudar engenheiros de software e profissionais de tecnologia a documentarem suas realizações de forma executiva, técnica e focada em impacto.

Com o Brag-Bot, rascunhos informais e anotações cotidianas são transformados automaticamente em **Brag Documents** estruturados e de alto impacto, prontos para serem apresentados em avaliações de desempenho (performance reviews) ou no preenchimento de planos de desenvolvimento individual (PDI).

---

## 🚀 Funcionalidades Principais

*   **Destilação por Inteligência Artificial**: Transforma notas rápidas e informais em linguagem corporativa profissional, mantendo um tom objetivo e livre de clichês emocionais.
*   **Mapeamento e Inferência de Métricas**: Identifica dados quantitativos ou infere a natureza da métrica de forma plausível para fundamentar a conquista.
*   **Segmentação Estruturada**: Organiza o documento final nos pilares fundamentais de impacto:
    *   **O Contexto**: A situação ou problema original que estava sendo enfrentado.
    *   **Ações Tomadas**: As ações técnicas e estratégicas passo a passo.
    *   **O Impacto**: O real valor gerado para o negócio (ganho de tempo, redução de falhas).
    *   **Métricas e Resultados**: Dados estritamente quantificáveis e técnicos.
    *   **Tecnologias Utilizadas**: Mapeamento automático de ferramentas, linguagens e plataformas.
*   **Histórico Persistido**: Salva automaticamente todas as conquistas geradas no navegador (`localStorage`), contando com uma arquitetura segura para renderização no lado do servidor (SSR).
*   **Cópia Rápida para Área de Trabalho**: Botão dedicado para copiar o documento formatado em texto legível para colar facilmente no Slack, Teams ou ferramentas corporativas.
*   **Gestão de Conquistas**: Permite excluir de forma ágil qualquer item do histórico local.

---

## 🛠️ Arquitetura do Projeto

O projeto utiliza uma stack moderna e robusta para garantir velocidade, escalabilidade e tipagem estática ponta a ponta:

*   **Frontend**: [Angular (v21)](https://angular.dev/) utilizando o novo sistema de **Signals** para reatividade, roteamento declarativo e [Tailwind CSS (v4)](https://tailwindcss.com/) para design responsivo e moderno.
*   **Backend & SSR**: Servidor [Express](https://expressjs.com/) configurado com a engine de Angular SSR (`@angular/ssr/node`), provendo suporte a SEO e renderização eficiente.
*   **Inteligência Artificial & Fluxos**: [Firebase Genkit](https://firebase.google.com/docs/genkit) integrado ao plugin `@genkit-ai/google-genai` usando o modelo **Gemini 2.5 Flash** para geração de conteúdo altamente otimizada e estruturada via schemas Zod.

---

## 📂 Estrutura de Pastas Chave

```text
├── src/
│   ├── app/
│   │   ├── dashboard/       # Componente do painel de criação e listagem
│   │   ├── detail/          # Componente de detalhes da conquista gerada
│   │   ├── services/        # Serviço HTTP e gerenciador de estado local do Brag-Bot
│   │   └── app.ts           # Componente raiz do Angular
│   ├── flows.ts             # Definição do fluxo Genkit e esquemas de IA (Zod)
│   ├── server.ts            # Servidor Express com rotas da API e motor Angular SSR
│   └── main.ts              # Arquivo de bootstrapping da aplicação cliente
├── tsconfig.json            # Configuração do compilador TypeScript
└── package.json             # Scripts e dependências do projeto
```

---

## ⚙️ Instalação e Configuração

### Pré-requisitos
*   [Node.js](https://nodejs.org/) (versão LTS recomendada)
*   Uma chave de API da Google Gemini (Google AI Studio)

### 1. Configurar as Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto contendo a sua chave do Gemini:

```env
GEMINI_API_KEY=sua_chave_de_api_aqui
```

### 2. Instalar Dependências
Na pasta raiz do projeto, instale os pacotes necessários rodando:

```bash
npm install
```

---

## 🚦 Como Executar o Projeto

### Servidor de Desenvolvimento
Inicie o servidor de desenvolvimento do Angular. A aplicação ficará disponível em `http://localhost:4200/`:

```bash
npm run start
```

### Genkit Developer UI
Para explorar, testar e debugar os fluxos de IA de forma isolada através do painel visual do Genkit, execute o comando:

```bash
npm run genkit:ui
```

---

## 📦 Build e Produção

Para compilar o projeto inteiro, otimizando os assets e preparando a aplicação para produção (incluindo o suporte para Server-Side Rendering):

```bash
npm run build
```

Após o término do build, você pode testar o servidor SSR de produção localmente rodando:

```bash
npm run serve:ssr:brag-bot
```

A aplicação em modo de produção escutará na porta `4000` (ou na porta configurada pela variável de ambiente `PORT`).
