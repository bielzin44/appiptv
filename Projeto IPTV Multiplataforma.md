# Projeto IPTV Multiplataforma

Este projeto visa desenvolver um Player IPTV completo e multiplataforma para Android, iOS e Roku TV, com um backend robusto para gerenciamento de canais e EPG.

## Estrutura do Projeto

- `/frontend`: Contém o código-fonte do aplicativo React Native para Android e iOS.
- `/backend`: Contém o código-fonte da API em Python/FastAPI.
- `/roku`: Contém o código-fonte da aplicação Roku em BrightScript/SceneGraph.

## Requisitos

### 1. Plataforma
- **React Native** para Android e iOS.
- **Roku SceneGraph** ou BrightScript para Roku.
- Estrutura única para facilitar manutenção e integração.

### 2. Frontend (React Native)
- Tela inicial com lista de canais (M3U/M3U8).
- Player integrado (ExoPlayer para Android, AVPlayer para iOS).
- Funcionalidades: busca, filtros, player em tela cheia, múltiplos áudios/legendas, favoritos, modo dark.
- Suporte offline para cache limitado.

### 3. Backend/API
- **Python FastAPI**.
- Endpoints: `/channels`, `/epg`, `/login`.
- Parser de M3U/M3U8 para JSON.

### 4. Roku TV
- Aplicação Roku em **BrightScript + SceneGraph**.
- Integração com o backend para listas de canais.
- Player simples e controle remoto básico.

### 5. Estrutura do Projeto
- Pastas organizadas: `/frontend`, `/backend`, `/roku`.
- Código bem documentado.
- README com instruções claras de instalação e execução.

### 6. Extras
- Função “Continuar assistindo”.
- Timeshift básico.
- Notificações push para novos conteúdos.

## Instalação e Execução

Siga os passos abaixo para configurar e executar o projeto em cada ambiente.

### 1. Backend (Python FastAPI)

O backend é responsável por servir a lista de canais e o EPG. Ele foi desenvolvido com FastAPI e Python.

#### Pré-requisitos
- Python 3.11 ou superior.
- `pip` (gerenciador de pacotes Python).

#### Configuração e Execução
1.  Navegue até o diretório `backend`:
    ```bash
    cd backend
    ```
2.  Crie e ative um ambiente virtual (recomendado):
    ```bash
    python3.11 -m venv venv
    source venv/bin/activate
    ```
3.  Instale as dependências:
    ```bash
    pip install -r requirements.txt
    ```
4.  Inicie o servidor FastAPI:
    ```bash
    uvicorn main:app --host 0.0.0.0 --port 8000 --reload
    ```
    O servidor estará disponível em `http://localhost:8000`.

### 2. Frontend (React Native - Android/iOS)

O frontend é o aplicativo móvel desenvolvido com React Native.

#### Pré-requisitos
- Node.js (versão LTS recomendada).
- npm ou Yarn.
- Java Development Kit (JDK) para Android.
- Android Studio com SDK e emulador configurados.
- Xcode com Command Line Tools para iOS (apenas macOS).
- Um dispositivo Android/iOS ou emulador/simulador.

#### Configuração e Execução
1.  Navegue até o diretório `frontend/IPTVPlayer`:
    ```bash
    cd frontend/IPTVPlayer
    ```
2.  Instale as dependências JavaScript:
    ```bash
    npm install
    ```
3.  Para Android:
    - Certifique-se de que um emulador Android esteja rodando ou um dispositivo esteja conectado.
    - Execute o aplicativo:
      ```bash
      npx react-native run-android
      ```
4.  Para iOS (apenas macOS):
    - Navegue para o diretório `ios` e instale os pods:
      ```bash
      cd ios && pod install && cd ..
      ```
    - Abra o projeto no Xcode (`ios/IPTVPlayer.xcworkspace`) e execute no simulador ou dispositivo.
    - Alternativamente, execute via linha de comando:
      ```bash
      npx react-native run-ios
      ```

### 3. Roku TV (BrightScript + SceneGraph)

A aplicação Roku é desenvolvida em BrightScript e SceneGraph.

#### Pré-requisitos
- Um dispositivo Roku configurado para modo de desenvolvedor.
- Ferramentas de desenvolvimento Roku (não há um SDK local, o desenvolvimento é feito via sideload).

#### Configuração e Execução
1.  Navegue até o diretório `roku`:
    ```bash
    cd roku
    ```
2.  **Configurar o IP do Backend:**
    - No arquivo `roku/components/ChannelScreen.brs`, localize a linha que define a URL do backend:
      ```brightscript
      req.SetUrl("http://localhost:8000/channels")
      ```
    - Substitua `localhost` pelo endereço IP da máquina onde o backend está rodando. Por exemplo, se o backend estiver rodando em `192.168.1.100`, a linha deve ser:
      ```brightscript
      req.SetUrl("http://192.168.1.100:8000/channels")
      ```
3.  **Sideload da Aplicação:**
    - Compacte o conteúdo do diretório `roku` em um arquivo `.zip` (certifique-se de que `manifest` e `source` estejam na raiz do zip).
    - Acesse a interface web do seu dispositivo Roku (digitando o IP do Roku no navegador).
    - Faça login com as credenciais de desenvolvedor.
    - Use a opção "Upload" para fazer o sideload do arquivo `.zip`.
    - A aplicação será instalada e iniciada no seu dispositivo Roku.

## Extras (Funcionalidades Futuras)

As seguintes funcionalidades foram identificadas como extras e podem ser implementadas em futuras iterações:

- **Continuar assistindo:** Salvar o progresso de reprodução do usuário.
- **Timeshift básico:** Permitir pausar e retroceder a transmissão ao vivo.
- **Notificações push:** Para novos conteúdos ou eventos importantes.
- **Favoritar canais:** Implementação completa de persistência de favoritos.

## Contribuição

Contribuições são bem-vindas! Por favor, siga as melhores práticas de desenvolvimento e envie pull requests.

## Licença

[Adicionar informações de licença aqui]

