// ============================================================
// components/AmountInput.tsx
// Componente responsável pelo campo de entrada do valor.
//
// Conceitos demonstrados:
//   - Props com TypeScript (AmountInputProps)
//   - Evento onChange tipado pelo React
//   - CSS Modules para escopo local de estilos
// ============================================================

import React from "react";
import styles from "../styles/AmountInput.module.css";
import { AmountInputProps } from "../types";

/**
 * AmountInput
 * Campo numérico onde o usuário digita o valor a converter.
 *
 * @param value    - Valor atual (string, para suportar dígitos parciais)
 * @param onChange - Callback chamado toda vez que o valor muda
 */
const AmountInput: React.FC<AmountInputProps> = ({ value, onChange, symbol }) => {
  /**
   * Valida a entrada: permite apenas números e até uma vírgula/ponto decimal.
   * Chamado pelo evento onChange do <input>.
   *
   * React.ChangeEvent<HTMLInputElement> é o tipo correto para
   * o evento de mudança de um <input>.
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Expressão regular: aceita dígitos, ponto decimal, virgula
    // e impede múltiplos separadores
    const sanitized = raw.replace(",", ".");
    if (/^\d*\.?\d{0,6}$/.test(sanitized) || sanitized === "") {
      onChange(sanitized);
    }
  };

  // Validação para mostrar mensagem de erro
  const numValue = parseFloat(value);
  const hasError = value !== "" && (isNaN(numValue) || numValue < 0);

  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor="amount-input">
        Valor
      </label>

      <div className={styles.inputWrapper}>
        {/* Símbolo decorativo — não é interativo */}
        <span className={styles.currencyHint} aria-hidden="true">
          {symbol}
        </span>

        <input
          id="amount-input"
          type="number"
          className={styles.input}
          value={value}
          onChange={handleChange}
          placeholder="0,00"
          min="0"
          step="any"
          // Acessibilidade: descreve o campo para leitores de tela
          aria-label="Valor a converter"
          aria-describedby="amount-error"
          autoComplete="off"
        />
      </div>

      {/* Mensagem de erro (acessível via aria-live) */}
      <span
        id="amount-error"
        className={styles.error}
        role="alert"
        aria-live="polite"
      >
        {hasError ? "Por favor, insira um valor válido." : ""}
      </span>
    </div>
  );
};

export default AmountInput;
