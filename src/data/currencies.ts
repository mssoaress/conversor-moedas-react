// ============================================================
// data/currencies.ts
// Lógica de integração de API e conversão dinâmica.
// ============================================================

import { Currency, CurrencyCode } from "../types";
import { getCurrencyInfo } from "./currenciesMetadata";

// Duração do cache local: 4 horas (4 * 60 * 60 * 1000 ms)
const CACHE_DURATION = 4 * 60 * 60 * 1000;
const CACHE_KEY = "conversor_rates_cache";
const CACHE_TIME_KEY = "conversor_rates_cache_time";

/**
 * Taxas de câmbio estáticas para fallback (USD como base).
 * Caso o usuário esteja offline ou a API falhe na primeira execução.
 */
export const FALLBACK_RATES: Record<string, number> = {
  USD: 1.0,
  BRL: 5.25,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 156.5,
  CAD: 1.37,
  AUD: 1.50,
  CNY: 7.25,
  ARS: 900.0,
  CLP: 920.0,
  COP: 3900.0,
  MXN: 17.5,
  CHF: 0.90,
  UYU: 39.0,
  PYG: 7500.0,
  BOB: 6.90,
};

/**
 * Moedas padrões baseadas nas taxas de fallback.
 */
export const FALLBACK_CURRENCIES: Currency[] = Object.keys(FALLBACK_RATES)
  .sort()
  .map((code) => getCurrencyInfo(code));

export interface ExchangeRatesData {
  rates: Record<string, number>;
  lastUpdate: string;
  currencies: Currency[];
}

/**
 * Busca taxas de câmbio da API de forma assíncrona, usando cache.
 */
export async function fetchExchangeRates(): Promise<ExchangeRatesData> {
  const now = Date.now();
  const cachedTime = localStorage.getItem(CACHE_TIME_KEY);
  const cachedDataStr = localStorage.getItem(CACHE_KEY);

  // Se o cache existir e for válido, use-o
  if (cachedTime && cachedDataStr && now - parseInt(cachedTime, 10) < CACHE_DURATION) {
    try {
      const cachedData = JSON.parse(cachedDataStr);
      if (cachedData && cachedData.rates) {
        const rates = cachedData.rates;
        const lastUpdate = cachedData.time_last_update_utc || new Date(parseInt(cachedTime, 10)).toUTCString();
        const currencies = Object.keys(rates)
          .sort()
          .map((code) => getCurrencyInfo(code));

        return {
          rates,
          lastUpdate,
          currencies,
        };
      }
    } catch (e) {
      console.warn("Erro ao ler cache local de taxas. Buscando da API...", e);
    }
  }

  // Se não houver cache válido, busca na API
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    if (data && data.result === "success" && data.rates) {
      // Salva no cache
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      localStorage.setItem(CACHE_TIME_KEY, now.toString());

      const rates = data.rates;
      const lastUpdate = data.time_last_update_utc;
      const currencies = Object.keys(rates)
        .sort()
        .map((code) => getCurrencyInfo(code));

      return {
        rates,
        lastUpdate,
        currencies,
      };
    }
    throw new Error("Formato de resposta inválido da API.");
  } catch (error) {
    console.error("Falha ao buscar taxas de câmbio online, usando fallback:", error);
    
    // Fallback: se houver algum cache antigo (mesmo expirado), usa ele ao invés do fallback estático
    if (cachedDataStr) {
      try {
        const cachedData = JSON.parse(cachedDataStr);
        const rates = cachedData.rates;
        const lastUpdate = cachedData.time_last_update_utc + " (Offline/Cache)";
        const currencies = Object.keys(rates)
          .sort()
          .map((code) => getCurrencyInfo(code));
        return { rates, lastUpdate, currencies };
      } catch (e) {}
    }

    // Caso contrário, usa as taxas de fallback estáticas
    return {
      rates: FALLBACK_RATES,
      lastUpdate: new Date().toUTCString() + " (Offline/Fallback)",
      currencies: FALLBACK_CURRENCIES,
    };
  }
}

/**
 * Realiza a conversão dinâmica entre duas moedas baseada nas taxas carregadas.
 *
 * @param amount - Valor a converter
 * @param from   - Moeda de origem
 * @param to     - Moeda de destino
 * @param rates  - Tabela de taxas de câmbio (tendo USD como base)
 * @returns      - Valor convertido
 */
export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  rates: Record<string, number>
): number {
  const rateFrom = rates[from];
  const rateTo = rates[to];

  if (!rateFrom || !rateTo) return 0;

  // Como as taxas são baseadas em USD:
  // 1 USD = rateFrom [FROM_CURRENCY] -> 1 [FROM_CURRENCY] = 1 / rateFrom USD
  // 1 USD = rateTo [TO_CURRENCY]
  // Logo, 1 [FROM_CURRENCY] = rateTo / rateFrom [TO_CURRENCY]
  const conversionRate = rateTo / rateFrom;
  const converted = amount * conversionRate;

  // Se a conversão resultar em algo menor que 0.01 mas maior que 0, mostra mais precisão
  if (converted > 0 && converted < 0.01) {
    return parseFloat(converted.toFixed(6));
  }
  return parseFloat(converted.toFixed(2));
}
