import React, { useState, useEffect } from "react";
import styles from "./styles/App.module.css";
import "./styles/global.css";

// Importação dos componentes filhos
import AmountInput from "./components/AmountInput";
import CurrencySelector from "./components/CurrencySelector";
import ResultDisplay from "./components/ResultDisplay";

// Importação da lógica de dados e tipos
import { fetchExchangeRates, convertCurrency, FALLBACK_RATES, FALLBACK_CURRENCIES } from "./data/currencies";
import { getCurrencyInfo } from "./data/currenciesMetadata";
import { Currency, CurrencyCode, ConversionResult } from "./types";

/**
 * App
 * Componente principal. Orquestra o estado, busca as taxas de câmbio online e gerencia a UI.
 */
const App: React.FC = () => {
  const [amount, setAmount] = useState<string>("");
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>("USD");
  const [toCurrency, setToCurrency] = useState<CurrencyCode>("BRL");
  const [result, setResult] = useState<ConversionResult | null>(null);

  // Estados para dados da API
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES);
  const [currencies, setCurrencies] = useState<Currency[]>(FALLBACK_CURRENCIES);
  const [lastUpdate, setLastUpdate] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Carrega as taxas de câmbio ao montar o componente
  const loadRates = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchExchangeRates();
      setRates(data.rates);
      setCurrencies(data.currencies);
      setLastUpdate(data.lastUpdate);
    } catch (err) {
      setError("Não foi possível carregar as taxas de câmbio atuais. Usando dados offline.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRates();
  }, []);

  /**
   * Executa a conversão baseada nas taxas carregadas
   */
  const handleConvert = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;

    const converted = convertCurrency(numAmount, fromCurrency, toCurrency, rates);
    const rate = rates[toCurrency] / rates[fromCurrency];

    setResult({
      amount: numAmount,
      fromCurrency,
      toCurrency,
      convertedAmount: converted,
      rate,
    });
  };

  // Re-calcula a conversão automaticamente se o usuário mudar as moedas ou valor e já houver resultado
  useEffect(() => {
    if (result !== null && amount !== "") {
      const numAmount = parseFloat(amount);
      if (!isNaN(numAmount) && numAmount > 0) {
        const converted = convertCurrency(numAmount, fromCurrency, toCurrency, rates);
        const rate = rates[toCurrency] / rates[fromCurrency];
        setResult({
          amount: numAmount,
          fromCurrency,
          toCurrency,
          convertedAmount: converted,
          rate,
        });
      } else {
        setResult(null);
      }
    } else if (amount === "") {
      setResult(null);
    }
  }, [fromCurrency, toCurrency, amount, rates]);

  /**
   * Troca as moedas de origem e destino
   */
  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  /**
   * Define um par de moedas popular rapidamente ao clicar no card
   */
  const handleSelectPopular = (from: string, to: string) => {
    setFromCurrency(from);
    setToCurrency(to);
    // Se houver valor preenchido, foca e já calcula
    if (amount) {
      setTimeout(() => handleConvert(), 50);
    }
  };

  const isDisabled =
    !amount ||
    parseFloat(amount) <= 0 ||
    isNaN(parseFloat(amount));

  // Formata o timestamp de atualização para exibição legível
  const formatUpdateTime = (utcString: string) => {
    if (!utcString) return "";
    try {
      const date = new Date(utcString);
      return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    } catch {
      return utcString;
    }
  };

  return (
    <main className={styles.card} role="main">
      {/* Cabeçalho */}
      <header className={styles.header}>
        <span className={styles.badge}>
          <span aria-hidden="true">🌐</span> Conversor Global
        </span>
        <h1 className={styles.title}>Câmbio Mundial</h1>
        <p className={styles.subtitle}>
          Taxas comerciais atualizadas em tempo real
        </p>
      </header>

      {loading ? (
        /* Tela de Carregamento */
        <div className={styles.loadingContainer}>
          <div className={styles.spinner} aria-hidden="true" />
          <p className={styles.loadingText}>Carregando moedas globais...</p>
        </div>
      ) : error && Object.keys(rates).length === 0 ? (
        /* Tela de Erro Crítico (sem fallback) */
        <div className={styles.errorContainer}>
          <p className={styles.errorTitle}>Ops! Ocorreu um problema</p>
          <p className={styles.errorMessage}>{error}</p>
          <button className={styles.retryButton} onClick={loadRates}>
            Tentar Novamente
          </button>
        </div>
      ) : (
        /* Conteúdo Principal */
        <>
          {/* Campo de valor com símbolo dinâmico */}
          <AmountInput
            value={amount}
            onChange={setAmount}
            symbol={getCurrencyInfo(fromCurrency).symbol}
          />

          {/* Seletor: moeda de origem */}
          <CurrencySelector
            label="De"
            value={fromCurrency}
            onChange={setFromCurrency}
            currencies={currencies}
          />

          {/* Botão de troca */}
          <div className={styles.swapRow} aria-hidden="true">
            <div className={styles.divider} />
            <button
              className={styles.swapButton}
              onClick={handleSwap}
              title="Trocar moedas"
              aria-label="Inverter moedas de origem e destino"
              type="button"
            >
              ⇅
            </button>
            <div className={styles.divider} />
          </div>

          {/* Seletor: moeda de destino */}
          <CurrencySelector
            label="Para"
            value={toCurrency}
            onChange={setToCurrency}
            currencies={currencies}
          />

          {/* Botão principal */}
          <button
            className={styles.convertButton}
            onClick={handleConvert}
            disabled={isDisabled}
            type="button"
            aria-label="Realizar conversão"
          >
            Calcular Conversão
          </button>

          {/* Resultado */}
          <section className={styles.resultSection} aria-label="Resultado da conversão">
            <ResultDisplay result={result} />
          </section>

          {/* Painel de Taxas Populares */}
          <div className={styles.popularContainer}>
            <div className={styles.popularHeader}>
              <span className={styles.popularTitle}>Conversões Populares</span>
              {lastUpdate && (
                <span className={styles.updateTime}>
                  Atualizado às {formatUpdateTime(lastUpdate)}
                </span>
              )}
            </div>
            <div className={styles.popularGrid}>
              <button
                type="button"
                className={styles.popularCard}
                onClick={() => handleSelectPopular("USD", "BRL")}
                aria-label="USD para BRL"
              >
                <span className={styles.popularPair}>🇺🇸 USD / 🇧🇷 BRL</span>
                <span className={styles.popularRate}>
                  R$ {convertCurrency(1, "USD", "BRL", rates).toFixed(2)}
                </span>
              </button>
              <button
                type="button"
                className={styles.popularCard}
                onClick={() => handleSelectPopular("EUR", "BRL")}
                aria-label="EUR para BRL"
              >
                <span className={styles.popularPair}>🇪🇺 EUR / 🇧🇷 BRL</span>
                <span className={styles.popularRate}>
                  R$ {convertCurrency(1, "EUR", "BRL", rates).toFixed(2)}
                </span>
              </button>
              <button
                type="button"
                className={styles.popularCard}
                onClick={() => handleSelectPopular("GBP", "BRL")}
                aria-label="GBP para BRL"
              >
                <span className={styles.popularPair}>🇬🇧 GBP / 🇧🇷 BRL</span>
                <span className={styles.popularRate}>
                  R$ {convertCurrency(1, "GBP", "BRL", rates).toFixed(2)}
                </span>
              </button>
            </div>
          </div>

          {/* Rodapé */}
          <footer className={styles.footer}>
            Taxas de câmbio fornecidas por ExchangeRate-API
          </footer>
        </>
      )}
    </main>
  );
};

export default App;
