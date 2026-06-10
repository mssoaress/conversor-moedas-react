import React, { useState, useRef, useEffect } from "react";
import styles from "../styles/CurrencySelector.module.css";
import { CurrencyCode, CurrencySelectorProps } from "../types";
import { getCurrencyInfo } from "../data/currenciesMetadata";

/**
 * CurrencySelector
 * Exibe um seletor de moedas em formato de menu suspenso (dropdown) pesquisável.
 * O usuário pode digitar o nome ou código da moeda para filtrá-la rapidamente.
 */
const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  label,
  value,
  onChange,
  currencies,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Obtém detalhes da moeda selecionada atualmente
  const selectedCurrency = getCurrencyInfo(value);

  // Fecha o dropdown ao clicar fora do componente
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // Foca o input de busca automaticamente quando o dropdown abre
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    } else {
      setSearchQuery(""); // Limpa a busca ao fechar
    }
  }, [isOpen]);

  // Acessibilidade: fechar com a tecla Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Filtra as moedas com base no termo de busca
  const filteredCurrencies = currencies.filter((currency) => {
    const normalizedQuery = searchQuery.toLowerCase().trim();
    if (!normalizedQuery) return true;

    return (
      currency.code.toLowerCase().includes(normalizedQuery) ||
      currency.name.toLowerCase().includes(normalizedQuery) ||
      (currency.symbol && currency.symbol.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <span className={styles.label}>{label}</span>

      {/* Botão de disparo do dropdown */}
      <button
        type="button"
        className={`${styles.trigger} ${isOpen ? styles.triggerActive : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`${label}: ${selectedCurrency.name}`}
      >
        <div className={styles.triggerContent}>
          <span className={styles.flag}>{selectedCurrency.flag}</span>
          <span className={styles.code}>{selectedCurrency.code}</span>
          <span className={styles.name}>{selectedCurrency.name}</span>
        </div>
        <span
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      {/* Painel de opções (aparece se isOpen for true) */}
      {isOpen && (
        <div className={styles.dropdownPanel} role="presentation">
          {/* Caixa de busca */}
          <div className={styles.searchContainer}>
            <input
              ref={searchInputRef}
              type="text"
              className={styles.searchInput}
              placeholder="Pesquisar moeda (Ex: Real, USD, €)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Pesquisar moeda"
              autoComplete="off"
            />
          </div>

          {/* Lista de moedas */}
          <div className={styles.optionsList} role="listbox" aria-label={label}>
            {filteredCurrencies.length > 0 ? (
              filteredCurrencies.map((currency) => {
                const isActive = currency.code === value;
                return (
                  <button
                    key={currency.code}
                    type="button"
                    className={`${styles.option} ${
                      isActive ? styles.optionActive : ""
                    }`}
                    onClick={() => {
                      onChange(currency.code as CurrencyCode);
                      setIsOpen(false);
                    }}
                    role="option"
                    aria-selected={isActive}
                  >
                    <div className={styles.optionLeft}>
                      <span className={styles.flag}>{currency.flag}</span>
                      <span className={styles.code}>{currency.code}</span>
                      <span className={styles.name}>{currency.name}</span>
                    </div>
                    {currency.symbol && (
                      <span className={styles.optionRight}>
                        {currency.symbol}
                      </span>
                    )}
                  </button>
                );
              })
            ) : (
              <div className={styles.noResults}>
                Nenhuma moeda encontrada para "{searchQuery}"
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencySelector;
