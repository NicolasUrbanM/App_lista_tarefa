# App Lista de Tarefas (To-Do List)

Um aplicativo simples de Lista de Tarefas (To-Do List) desenvolvido em React Native (Expo). O aplicativo permite adicionar, remover e marcar/desmarcar tarefas como concluídas.

## Funcionalidades
- **Adicionar Tarefas:** Insira novas tarefas através da barra de input inferior
- **Visualizar:** Exibe a lista completa com controle de rolagem (scroll)
- **Remover:** Cada tarefa possui um botão para ser apagada (X)
- **Marcar Concluída:** Toque em uma tarefa para marcá-la como concluída (o texto será riscado e terá um ícone indicando conclusão)

## Como Executar o Aplicativo

### Pré-requisitos
- Ter o [Node.js](https://nodejs.org/) instalado no seu computador.
- Ter o [Git](https://git-scm.com/) (opcional, para clonar repositórios).

### Instalação de Dependências
1. Abra o terminal (Prompt de Comando, PowerShell ou Terminal do VS Code) na pasta raiz do projeto (onde você descompactar).
2. Execute o comando abaixo para instalar todas as dependências necessárias do projeto:
```bash
npm install
```

### Comando de Execução
Para iniciar o metro bundler do aplicativo localmente, na mesma pasta, rode o seguinte comando:
```bash
npx expo start
```
Ou se preferir:
```bash
npm start
```

Isso fará o seu terminal exibir um **QR Code**.
- **Android**: Baixe o aplicativo [Expo Go](https://expo.dev/client) na Google Play Store. Com o aplicativo aberto, você pode escanear o QR code exibido pelo terminal.
- **iOS**: Baixe o aplicativo Repo Go na Apple App Store. Use o seu aplicativo de Câmera padrão para ler o QR Code e abri-lo no Expo Go.
- Pressione **w** no terminal para visualizar instantaneamente na Web diretamente no seu navegador.
