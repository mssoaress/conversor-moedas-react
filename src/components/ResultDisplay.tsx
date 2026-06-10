// ============================================================
// components/ResultDisplay.tsx
// Exibe o resultado da conversão ou um placeholder.
//
// Conceitos demonstrados:
//   - Renderização condicional (if/else em JSX)
//   - Formatação de números com Intl.NumberFormat
//   - Props opcionais com null check
// ============================================================

import React from "react";
import styles from "../styles/ResultDisplay.module.css";
import { ResultDisplayProps } from "../types";
import { getCurrencyInfo } from "../data/currenciesMetadata";

/**
 * Formata um número de acordo com o locale.
 */
function formatAmount(value: number): string {
  // Ajusta precisão decimal para valores muito pequenos
  const isTiny = value > 0 && value < 0.01;
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: isTiny ? 4 : 2,
    maximumFractionDigits: isTiny ? 6 : 2,
  }).format(value);
}

/**
 * ResultDisplay
 * Mostra o valor convertido com detalhes da taxa usada.
 * Se ainda não houve conversão (result === null), exibe um placeholder.
 */
const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  // Renderização condicional: se não há resultado, mostra placeholder
  if (!result) {
    return (
      <div className={styles.placeholder} aria-live="polite">
        <span className={styles.placeholderIcon} aria-hidden="true">
          💱
        </span>
        O resultado aparecerá aqui
      </div>
    );
  }

  // Busca os metadados das moedas dinamicamente
  const fromCurrencyInfo = getCurrencyInfo(result.fromCurrency);
  const toCurrencyInfo = getCurrencyInfo(result.toCurrency);

  return (
    <div className={styles.container} aria-live="polite" aria-atomic="true">
      {/* Valor principal convertido */}
      <div className={styles.main}>
        <span className={styles.symbol}>{toCurrencyInfo.symbol}</span>
        <span className={styles.amount} aria-label="Valor convertido">
          {formatAmount(result.convertedAmount)}
        </span>
        <span className={styles.currency}>
          {toCurrencyInfo.flag} {result.toCurrency}
        </span>
      </div>

      {/* Detalhes: valor original e taxa usada */}
      <div className={styles.details}>
        <div className={styles.detail}>
          <span className={styles.detailLabel}>Valor original:</span>
          <span className={styles.detailValue}>
            {fromCurrencyInfo.flag} {fromCurrencyInfo.symbol}{" "}
            {formatAmount(result.amount)} {result.fromCurrency}
          </span>
        </div>
        
        <div className={styles.detail}>
          <span className={styles.detailLabel}>Taxa de conversão:</span>
          <span className={styles.detailValue}>
            1 {result.fromCurrency} = {formatAmount(result.rate)} {result.toCurrency}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
