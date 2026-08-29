# Guia de Instalação do APK e Deploy do Servidor Online

Este guia explica como compilar o arquivo APK para instalar no seu celular e como hospedar o servidor online para que o jogo funcione 24h sem o seu PC ligado.

---

## Passo 1: Instalar o APK no seu Celular (O APK já está pronto!)

Como conseguimos compilar o APK diretamente do seu computador usando as ferramentas locais existentes, você não precisa fazer nenhuma compilação! O APK já foi gerado e salvo na sua pasta de Downloads.

### 1.1 Localizar o APK
O arquivo está em sua pasta principal de Downloads com o seguinte nome:
- Nome do arquivo: `Harvest_Horizon.apk` (tamanho super otimizado: **7.7 MB**)
- Caminho completo: [Harvest_Horizon.apk](file:///c:/Users/kgmf2/Downloads/Harvest_Horizon.apk)

### 1.2 Instalar no Celular
1. Envie o arquivo `Harvest_Horizon.apk` do seu computador para o seu celular. Você pode fazer isso de várias formas:
   - Enviando para você mesmo pelo **WhatsApp Web**.
   - Colocando o arquivo no seu **Google Drive** e baixando pelo celular.
   - Conectando o seu celular ao PC com um cabo USB e copiando o arquivo diretamente para a memória do celular.
2. No seu celular, abra o arquivo `Harvest_Horizon.apk` (ou clique na notificação de download/recebimento).
3. O celular perguntará se você deseja instalar o aplicativo.
   - *Nota:* Se for o primeiro APK que você instala fora da Google Play Store, o Android pedirá que você permita a instalação de "Fontes desconhecidas" para o gerenciador de arquivos ou navegador. Ative essa opção e prossiga com a instalação.
4. O jogo "Harvest Horizon" será instalado e já estará pronto na sua lista de aplicativos!

---

## Passo 2: Hospedar o Servidor Online (Sem usar o seu PC)

Como o jogo possui recursos multiplayer (jornal de trocas, compras e fazendas online), o servidor precisa estar rodando na nuvem. Usaremos o **Render.com**, que é gratuito e suporta WebSockets.

### 2.1 Criar o Repositório no GitHub (Pelo Navegador - Sem precisar instalar o Git)
1. Acesse [github.com](https://github.com) e crie uma conta gratuita (se já não tiver).
2. Clique em **New** (Novo) para criar um repositório.
3. Escolha um nome (ex: `harvest-horizon`) e marque como **Public** ou **Private**. Clique em **Create repository**.
4. Na página do repositório criado, clique no link para enviar arquivos existentes (*"upload an existing file"*).
5. Arraste e solte os arquivos e pastas de `C:\Users\kgmf2\Downloads\harvest-horizon (1)` para a página do GitHub.
   > [!IMPORTANT]
   > **Atenção:** Certifique-se de que a pasta `src` inteira (com todos os arquivos dentro dela, como `main.tsx`, `App.tsx` e as subpastas) foi incluída no upload. Se a pasta `src` não for enviada, o Render dará o erro *"Failed to resolve /src/main.tsx"*.
   > **Não envie** as pastas `node_modules` e `android` (elas são pesadas e não devem ir para o GitHub).
6. Aguarde todos os arquivos carregarem e clique em **Commit changes** para salvar.

### 2.2 Configurar o Servidor no Render.com
1. Acesse [render.com](https://render.com) e crie uma conta gratuita (você pode entrar usando a sua conta do GitHub).
2. No painel do Render, clique no botão azul **New +** e escolha **Web Service**.
3. Conecte sua conta do GitHub e selecione o repositório `harvest-horizon` que você criou.
4. Preencha as seguintes configurações:
   - **Name**: `harvest-horizon` (se este nome já estiver em uso, coloque outro, ex: `meu-harvest-horizon`)
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: Escolha a opção **Free** (Grátis).
5. Se o jogo usar chave de API do Gemini, clique em **Advanced** -> **Add Environment Variable**:
   - Chave: `GEMINI_API_KEY`
   - Valor: *(Cole a sua chave de API do Gemini)*
6. Clique em **Create Web Service**.
7. O Render começará a compilar e iniciar o seu servidor. Em instantes, ele exibirá um link como:
   `https://harvest-horizon-xxxx.onrender.com`

---

## Passo 3: Apontar o seu APK para o seu Novo Servidor

Por padrão, configuramos o jogo para conectar ao servidor `harvest-horizon.onrender.com`. Se a sua URL do Render for diferente (ex: `https://meu-harvest-horizon.onrender.com`), você deve ajustar isso no código antes de gerar o APK final:

1. Abra o arquivo `C:\Users\kgmf2\Downloads\harvest-horizon (1)\src\utils\multiplayerClient.ts` no seu editor.
2. Procure pela linha 97:
   ```typescript
   const prodServer = process.env.PRODUCTION_SERVER_URL || 'harvest-horizon.onrender.com';
   ```
3. Mude `'harvest-horizon.onrender.com'` para a URL do seu servidor do Render (sem o `https://` e sem a barra `/` no final). Exemplo:
   ```typescript
   const prodServer = process.env.PRODUCTION_SERVER_URL || 'meu-harvest-horizon.onrender.com';
   ```
4. Salve o arquivo.
5. No terminal (aqui ou no seu PC), rode:
   ```powershell
   npm.cmd run build
   npx.cmd cap sync
   ```
6. Agora, volte ao **Android Studio** e clique em **Build -> Build APK(s)** novamente. O novo APK gerado se conectará direto ao seu servidor online!
