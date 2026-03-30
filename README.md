# ♻️ ReciclaUniritter

Frontend do aplicativo de gerenciamento de lixeiras do campus da Uniritter.

---

## 📌 Sobre o Projeto

O **ReciclaUniritter** é uma aplicação web desenvolvida para promover a sustentabilidade e facilitar a reciclagem no campus da **Universidade Ritter dos Reis (Uniritter)**. O sistema conta com dois perfis principais: **estudantes** e **funcionários**, cada um com funcionalidades específicas para melhorar a gestão dos resíduos no campus.

---

## 🎯 Objetivos

- Informar os **estudantes** sobre a localização de todas as lixeiras espalhadas pelo campus em **tempo real**, auxiliando-os a encontrar o ponto de descarte mais próximo.
- Notificar os **funcionários responsáveis** quando alguma lixeira estiver cheia, garantindo que a coleta seja feita de forma ágil e eficiente.

---

## 👥 Perfis de Usuário

### 🎓 Estudante
- Visualiza no mapa do campus a **localização em tempo real** de todas as lixeiras disponíveis.
- Pode utilizar o sistema de navegação para chegar até a lixeira mais próxima.
- Tem acesso a informações sobre os tipos de resíduos aceitos em cada lixeira.

### 🧹 Funcionário
- Recebe **notificações automáticas** quando uma lixeira atinge sua capacidade máxima.
- Visualiza no painel quais lixeiras necessitam de limpeza/esvaziamento.
- Pode atualizar o status de uma lixeira após realizar a coleta.

---

## 🗺️ Funcionalidades

- 📍 **Mapa interativo** com a localização de todas as lixeiras do campus
- 🔔 **Sistema de notificações** para alertar funcionários sobre lixeiras cheias
- 📊 **Painel de gestão** para acompanhamento do status de cada lixeira
- 🔄 **Atualização em tempo real** do nível de ocupação das lixeiras
- 🔐 **Autenticação por perfil** (estudante / funcionário)

---

## 🛠️ Tecnologias Utilizadas

- **React** — Biblioteca JavaScript para construção de interfaces
- **JavaScript / TypeScript** — Linguagem principal do frontend
- **CSS / Styled Components** — Estilização da aplicação
- **API de Mapas** — Exibição das localizações em tempo real

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 16 ou superior)
- Gerenciador de pacotes **npm** ou **yarn**

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Jcolares34/FrontendReciclaUniritter.git

# Acesse a pasta do projeto
cd FrontendReciclaUniritter

# Instale as dependências
npm install

# Execute a aplicação em modo de desenvolvimento
npm start
```

A aplicação estará disponível em `http://localhost:3000`.

---

## 📁 Estrutura do Projeto

```
FrontendReciclaUniritter/
├── public/
├── src/
│   ├── components/     # Componentes reutilizáveis
│   ├── pages/          # Páginas da aplicação
│   ├── services/       # Integração com a API
│   ├── context/        # Gerenciamento de estado global
│   └── assets/         # Imagens e ícones
├── package.json
└── README.md
```

---

## 🤝 Contribuição

Contribuições são bem-vindas! Siga os passos abaixo para contribuir:

1. Faça um **fork** do projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/minha-feature`)
3. Faça o **commit** das suas alterações (`git commit -m 'feat: minha nova feature'`)
4. Faça o **push** para a branch (`git push origin feature/minha-feature`)
5. Abra um **Pull Request**

---

## 📄 Licença

Este projeto foi desenvolvido como parte de um projeto acadêmico na **Universidade Ritter dos Reis (Uniritter)**.

---

> Desenvolvido com 💚 para promover a sustentabilidade no campus da Uniritter.
