# 💱 Conversor de Moedas — React + TypeScript

Projeto educacional de um conversor de moedas com foco em boas práticas e código comentado para iniciantes.

## 🗂️ Estrutura do Projeto

```
conversor-moedas/
├── index.html              # HTML base — React monta aqui
├── package.json            # Dependências e scripts
├── tsconfig.json           # Configuração do TypeScript
├── vite.config.ts          # Configuração do Vite (bundler)
└── src/
    ├── main.tsx            # Ponto de entrada — monta o <App>
    ├── App.tsx             # Componente raiz com estado global
    ├── data/
    │   └── currencies.ts   # Taxas de câmbio e função de conversão
    ├── types/
    │   └── index.ts        # Interfaces e tipos TypeScript
    ├── components/
    │   ├── AmountInput.tsx     # Campo de valor
    │   ├── CurrencySelector.tsx # Seletor de moeda (botões)
    │   └── ResultDisplay.tsx   # Exibição do resultado
    └── styles/
        ├── global.css              # Variáveis e reset global
        ├── App.module.css          # Estilos do App
        ├── AmountInput.module.css  # Estilos do input
        ├── CurrencySelector.module.css
        └── ResultDisplay.module.css
```

## 🚀 Como rodar

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev

# 3. Abra no navegador: http://localhost:5173
```

## 🛠️ Tecnologias

| Tecnologia | Versão | Finalidade |
|---|---|---|
| React | 18 | Interface e componentes |
| TypeScript | 5 | Tipagem estática |
| Vite | 5 | Build e dev server |
| CSS Modules | — | Estilos com escopo local |

## 🧩 Conceitos React/TS abordados

- **useState** — Gerenciamento de estado local
- **Props tipadas** — Interfaces TypeScript para props
- **CSS Modules** — Estilos sem conflito entre componentes
- **Renderização condicional** — Exibir resultado ou placeholder
- **Funções puras** — Lógica de conversão separada da UI
- **Acessibilidade** — role, aria-label, aria-live

## 🔮 Próximos passos (integração com API real)

Para substituir as taxas fixas por dados reais, edite `src/data/currencies.ts`:

```typescript
// Exemplo com a API Open Exchange Rates (gratuita)
export async function fetchRates(base: CurrencyCode): Promise<Record<CurrencyCode, number>> {
  const response = await fetch(
    `https://openexchangerates.org/api/latest.json?app_id=SUA_CHAVE&base=${base}`
  );
  const data = await response.json();
  return data.rates;
}
```

Você também pode usar a **AwesomeAPI** (gratuita, em português):
```
https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL
```
