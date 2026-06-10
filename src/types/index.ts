// ============================================================
// types/index.ts
// Define todos os tipos TypeScript usados na aplicação.
// TypeScript nos ajuda a evitar erros ao deixar claro
// quais valores cada variável/prop pode receber.
// ============================================================

/**
 * Representa os códigos de moeda suportados.
 * Como agora suportamos todas as moedas do mundo dinamicamente, é representado por string.
 */
export type CurrencyCode = string;

/**
 * Descreve uma moeda com seu código, nome, símbolo e bandeira opcional.
 */
export interface Currency {
  code: CurrencyCode;
  name: string;
  symbol: string;
  flag?: string;
}

/**
 * Descreve o resultado de uma conversão.
 */
export interface ConversionResult {
  amount: number;          // Valor original digitado pelo usuário
  fromCurrency: CurrencyCode; // Moeda de origem
  toCurrency: CurrencyCode;   // Moeda de destino
  convertedAmount: number; // Valor convertido
  rate: number;            // Taxa de câmbio utilizada
}

/**
 * Props do componente AmountInput.
 * "Props" são as "propriedades" que passamos de pai para filho.
 */
export interface AmountInputProps {
  value: string;
  onChange: (value: string) => void; // Função chamada ao digitar
  symbol: string;                     // Símbolo da moeda atual (ex: R$, $)
}

/**
 * Props do componente CurrencySelector.
 */
export interface CurrencySelectorProps {
  label: string;
  value: CurrencyCode;
  onChange: (value: CurrencyCode) => void;
  currencies: Currency[];
}

/**
 * Props do componente ResultDisplay.
 * O "?" indica que a prop é opcional — pode ser null.
 */
export interface ResultDisplayProps {
  result: ConversionResult | null;
}
