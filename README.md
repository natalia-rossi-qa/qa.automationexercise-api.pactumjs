# 🔌 QA Automation Exercise - API Tests

Projeto de automação de testes de API para o [ServerRest](https://serverest.dev) utilizando PactumJS e Joi para validação de contratos.

## 📋 Sobre o Projeto

Este projeto implementa testes automatizados de API seguindo as melhores práticas:
- ✅ Testes funcionais completos
- ✅ Testes de contrato com Joi
- ✅ Padrão Triple A (Arrange, Act, Assert)
- ✅ Helpers reutilizáveis
- ✅ Relatórios Mochawesome
- ✅ CI/CD com GitHub Actions
- ✅ Código modular e organizado

## 🎯 Endpoints Testados

### 🔐 Login (POST /login)
- ✅ Login com sucesso
- ✅ Validação de contrato
- ✅ Login com credenciais inválidas
- ✅ Validação de token de autorização

### 👥 Usuários (CRUD Completo)
- **POST /usuarios** - Criar usuário (com teste de contrato)
- **GET /usuarios** - Listar todos os usuários
- **GET /usuarios/{_id}** - Buscar usuário por ID
- **PUT /usuarios/{_id}** - Atualizar usuário
- **DELETE /usuarios/{_id}** - Deletar usuário

### 📦 Produtos (CRUD Completo)
- **POST /produtos** - Criar produto (com teste de contrato)
- **GET /produtos** - Listar todos os produtos
- **GET /produtos/{_id}** - Buscar produto por ID
- **PUT /produtos/{_id}** - Atualizar produto
- **DELETE /produtos/{_id}** - Deletar produto

## 🛠️ Tecnologias Utilizadas

- **PactumJS** v3 - Framework de testes de API
- **Mocha** - Framework de testes
- **Joi** v17 - Validação de schemas (contratos)
- **Chai** - Biblioteca de asserções
- **Mochawesome** - Relatórios HTML
- **GitHub Actions** - CI/CD

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado:

- **Node.js** v18 ou superior ([Download](https://nodejs.org/))
- **NPM** v9 ou superior (incluído com Node.js)
- **Git** ([Download](https://git-scm.com/))

Verificar instalação:
```bash
node --version
npm --version
git --version
```

## 🔧 Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/natalia-rossi-qa/qa.automationexercise-api.pactumjs.git
cd qa.automationexercise-api.pactumjs
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Verifique a instalação:**
```bash
npm test -- --version
```

## ▶️ Execução dos Testes

### Executar todos os testes
```bash
npm test
```

### Executar suite específica
```bash
# Testes de Login
npm run test:login

# Testes de Usuários
npm run test:users

# Testes de Produtos
npm run test:products
```

### Executar testes com relatório HTML
```bash
npm run test:report
```

### Executar apenas testes de smoke
```bash
npm run test:smoke
```

## 📊 Relatórios

### Visualizar relatório Mochawesome

Após executar `npm run test:report`, o relatório será gerado em:
```
mochawesome-report/api-test-report.html
```

Abra o arquivo no navegador para visualizar:
- ✅ Status detalhado de cada teste
- 📊 Estatísticas gerais (passed, failed, pending)
- ⏱️ Tempo de execução de cada teste
- 📈 Gráficos e métricas
- 📝 Logs de requisições e respostas

## 📁 Estrutura do Projeto

```
qa.automationexercise-api.pactumjs/
├── .github/
│   └── workflows/
│       └── api-tests.yml         # Pipeline GitHub Actions
├── test/
│   ├── schemas/                  # Schemas Joi para validação
│   │   ├── login.schema.js      # Schemas de login
│   │   ├── user.schema.js       # Schemas de usuário
│   │   └── product.schema.js    # Schemas de produto
│   ├── helpers/                  # Funções auxiliares
│   │   └── request.helper.js    # Helper de requisições
│   ├── data/
│   │   └── fixtures.js          # Dados de teste
│   └── specs/                    # Test Specs
│       ├── login.spec.js        # Testes de login
│       ├── users.spec.js        # Testes de usuários
│       └── products.spec.js     # Testes de produtos
├── package.json                  # Dependências e scripts
├── .gitignore                    # Arquivos ignorados
└── README.md                     # Documentação
```

## 🏗️ Arquitetura e Padrões

### Triple A Pattern (Arrange, Act, Assert)
Todos os testes seguem a estrutura:
```javascript
it('Should do something', async () => {
    // Arrange - Preparação dos dados
    const userData = generateUser();
    
    // Act - Execução da ação
    const response = await pactum.spec()
        .post('/usuarios')
        .withJson(userData)
        .expectStatus(201);
    
    // Assert - Verificação dos resultados
    expect(response.body).to.have.property('_id');
});
```

### Validação de Contratos com Joi
```javascript
// Define schema
const userSchema = Joi.object({
    _id: Joi.string().required(),
    nome: Joi.string().required(),
    email: Joi.string().email().required()
});

// Valida resposta
const { error } = userSchema.validate(response.body);
expect(error).to.be.undefined;
```

### Helpers Reutilizáveis
- Funções para criar/deletar usuários e produtos
- Geração automática de dados de teste
- Gerenciamento de tokens de autenticação
- Limpeza automática após cada teste

## 🧪 Tipos de Testes Implementados

### 1. Testes Funcionais
Validam o comportamento correto da API:
- Criação de recursos
- Leitura de dados
- Atualização de registros
- Deleção de recursos
- Tratamento de erros

### 2. Testes de Contrato
Validam a estrutura das respostas:
- Campos obrigatórios presentes
- Tipos de dados corretos
- Formato de mensagens padronizado
- Schemas validados com Joi

### 3. Testes Negativos
Validam comportamentos de erro:
- Dados inválidos
- Autenticação faltando
- IDs inexistentes
- Duplicação de dados

### 4. Testes de Integração
Validam fluxos completos:
- Criar usuário → Fazer login → Criar produto
- Atualizar recurso → Verificar atualização
- Deletar recurso → Verificar deleção

## 🔄 CI/CD - GitHub Actions

O projeto está configurado com pipeline automático que:
- ✅ Executa em cada push/PR
- 🔄 Instala dependências automaticamente
- 🧪 Roda todos os testes de API
- 📊 Gera relatórios Mochawesome
- 📦 Arquiva resultados como artifacts
- ⏰ Execução agendada (Segunda a Sexta, 8h UTC)

### Visualizar resultados no GitHub
1. Acesse a aba **Actions** no repositório
2. Selecione a execução desejada
3. Baixe os artifacts:
   - `mochawesome-report` - Relatório HTML completo

## 🐛 Troubleshooting

### Erro: Timeout em requisições
```javascript
// Aumente o timeout no package.json
"test": "mocha test/specs/**/*.spec.js --timeout 20000"
```

### Erro: Conexão com API
- Verifique se a API está acessível: https://serverest.dev
- Verifique sua conexão de internet
- Tente executar um teste isolado

### Testes falhando aleatoriamente
- Problemas de dados duplicados: a fixture gera dados únicos
- Verifique os hooks de cleanup (after/afterEach)
- Execute testes individualmente para identificar o problema

## 📝 Boas Práticas Implementadas

✅ **Isolamento de Testes**: Cada teste é independente  
✅ **Cleanup Automático**: Recursos criados são deletados  
✅ **Dados Dinâmicos**: Geração de dados únicos para cada execução  
✅ **Validação de Contratos**: Todos os endpoints têm testes de schema  
✅ **Código Reutilizável**: Helpers para operações comuns  
✅ **Nomenclatura Clara**: Descrições auto-explicativas  
✅ **Cobertura Completa**: CRUD completo + casos de erro  
✅ **Performance**: Testes rápidos e eficientes  

## 📚 Exemplos de Uso

### Criar um teste simples
```javascript
import pactum from 'pactum';
import { expect } from 'chai';

describe('Meu Teste', () => {
    it('Should test endpoint', async () => {
        const response = await pactum.spec()
            .get('/usuarios')
            .expectStatus(200);
        
        expect(response.body).to.have.property('usuarios');
    });
});
```

### Validar contrato
```javascript
import Joi from 'joi';

const mySchema = Joi.object({
    id: Joi.string().required(),
    name: Joi.string().required()
});

const { error } = mySchema.validate(response.body);
expect(error).to.be.undefined;
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças (`git commit -m 'Add NovaFeature'`)
4. Push para a branch (`git push origin feature/NovaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença ISC.

## 👤 Autora

Desenvolvido por Natália Rossi como parte do desafio técnico de QA Automation.


## 🔗 Links Úteis

- [Documentação PactumJS](https://pactumjs.github.io/)
- [Documentação Joi](https://joi.dev/api/)
- [API ServerRest](https://serverest.dev/)
- [Swagger ServerRest](https://serverest.dev/#/)
