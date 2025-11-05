# Dashboard de Simulação de Reajuste Abusivo de Plano de Saúde

Um dashboard moderno e intuitivo para simular e calcular reajustes abusivos de plano de saúde, com visualizações dinâmicas e análise de prescrição.

## 🎯 Características

- **Interface Moderna:** Design escuro com gradientes e animações suaves
- **Responsivo:** Funciona em desktop, tablet e mobile
- **Cálculos Precisos:** Simulação de reajustes com análise de prescrição (3 anos)
- **Visualizações Dinâmicas:** Gráficos de evolução e diferença acumulada
- **Exportação para Excel:** Exporte os dados em formato XLSX
- **Cenários Flexíveis:** Simule diferentes tipos de reajuste questionado

## 🚀 Como Usar

### Localmente

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Iniciar o servidor:**
   ```bash
   npm start
   ```

3. **Acessar no navegador:**
   ```
   http://localhost:3000
   ```

### Implantação

#### Vercel (Recomendado)

1. **Fazer login na Vercel:**
   ```bash
   npm install -g vercel
   vercel login
   ```

2. **Fazer deploy:**
   ```bash
   vercel
   ```

#### Netlify

1. **Conectar repositório Git**
2. **Configurar build:**
   - Build command: `npm install`
   - Publish directory: `.`

## 📊 Funcionalidades

### Painel de Entrada
- Nome do Cliente
- Valor Inicial da Mensalidade
- Data de Início da Simulação
- Data da Citação (marco interrumptivo da prescrição)
- Data Final da Análise
- Seletor de Cenário (VCMH, Faixa Etária ou Ambos)

### KPIs Principais
- **Total a Devolver:** Valor total a ser ressarcido
- **Valor Correto Atual:** Valor que deveria ser cobrado
- **Valor Cobrado Atual:** Valor efetivamente cobrado
- **Valor Atualizado:** Simulação baseada no cenário selecionado

### Visualizações
- **Gráfico de Evolução:** Comparação mensal entre valor correto e cobrado
- **Gráfico de Diferença Acumulada:** Evolução do valor a devolver
- **Tabela Detalhada:** Detalhamento mensal com prescrição

### Resumo da Análise
- Período analisado
- Meses ressarcíveis vs prescritos
- Percentual médio de reajuste
- Valor médio mensal cobrado a mais
- Informações importantes sobre prescrição

## 🛠️ Tecnologias

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Node.js, Express
- **Gráficos:** Chart.js
- **Exportação:** XLSX
- **Deploy:** Vercel/Netlify

## 📝 Estrutura de Arquivos

```
dashboard-reajuste/
├── index.html          # Estrutura HTML
├── styles.css          # Estilos CSS
├── app.js              # Lógica JavaScript
├── server.js           # Servidor Express
├── package.json        # Dependências do projeto
├── vercel.json         # Configuração Vercel
├── .gitignore          # Arquivos a ignorar no Git
└── README.md           # Este arquivo
```

## ⚖️ Informações Importantes

- O ressarcimento é limitado a **3 anos antes da citação** (marco interrumptivo da prescrição)
- Os reajustes lícitos (VCMH, faixa etária dentro do limite) **não são questionados**
- A simulação considera apenas o período **não prescrito**
- Para análise completa, consulte um **advogado especializado**

## 📄 Licença

MIT

## 👨‍💻 Desenvolvido por

Manus AI Assistant

---

**Nota:** Este dashboard é uma ferramenta de simulação e não substitui orientação jurídica profissional.
