# Formulário de Cadastro de Usuário

Um formulário moderno e responsivo para cadastro de usuários, construído com React e validação de campos.

## 🚀 Funcionalidades

- **Validação em tempo real** usando react-hook-form
- **Máscara de telefone** usando react-input-mask
- **Design responsivo** e moderno
- **Validações específicas** para cada campo:
  - Nome: mínimo 3 caracteres
  - E-mail: formato válido
  - Telefone: 11 dígitos com máscara
  - Senha: mínimo 6 caracteres, com letra maiúscula, minúscula e número
  - Confirmação de senha: deve coincidir com a senha
- **Tela de sucesso** após cadastro bem-sucedido
- **Animações** suaves e feedback visual

## 📋 Campos do Formulário

1. **Nome completo** - Obrigatório, mínimo 3 caracteres
2. **E-mail** - Obrigatório, formato válido
3. **Telefone** - Obrigatório, formato (99) 99999-9999
4. **Senha** - Obrigatória, mínimo 6 caracteres com complexidade
5. **Confirmar senha** - Obrigatória, deve coincidir

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework principal
- **react-hook-form** - Validação de formulários
- **react-input-mask** - Máscara para campo de telefone
- **CSS3** - Estilos e animações

## 📦 Instalação

1. **Clone ou baixe** o projeto para sua máquina
2. **Instale as dependências**:
   ```bash
   npm install
   ```
3. **Execute o projeto**:
   ```bash
   npm start
   ```

## 🌐 Uso

1. O projeto será aberto automaticamente no navegador em `http://localhost:3000`
2. Preencha todos os campos do formulário
3. As validações aparecem em tempo real
4. Após preencher corretamente, clique em "Criar conta"
5. Uma tela de sucesso será exibida com os dados cadastrados
6. Após 5 segundos, a tela de sucesso desaparece automaticamente
7. Você pode clicar em "Voltar ao formulário" para fazer um novo cadastro

## 📱 Responsividade

O formulário é totalmente responsivo e funciona bem em:
- Desktop
- Tablet
- Mobile

## 🎨 Personalização

Os estilos podem ser facilmente personalizados editando o arquivo `src/App.css`. O projeto usa:
- Gradientes modernos
- Sombras suaves
- Animações CSS
- Paleta de cores personalizável

## 📝 Estrutura do Projeto

```
src/
├── App.js          # Componente principal com o formulário
├── App.css         # Estilos do formulário
├── index.js        # Ponto de entrada da aplicação
└── index.css       # Estilos globais

public/
└── index.html      # HTML principal

package.json        # Dependências e scripts
README.md           # Este arquivo
```

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm build` - Cria a versão de produção
- `npm test` - Executa os testes
- `npm eject` - Ejetar configurações do Create React App

## 📄 Licença

Este projeto é de código aberto e pode ser usado livremente para fins educacionais e comerciais.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Enviar pull requests
- Compartilhar o projeto

---

**Desenvolvido com ❤️ usando React**
