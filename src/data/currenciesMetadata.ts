import { Currency } from "../types";

/**
 * Catálogo com metadados das principais moedas do mundo em português.
 * Inclui bandeira (emoji), nome completo e o símbolo correspondente.
 */
export const CURRENCIES_METADATA: Record<string, Omit<Currency, "code">> = {
  BRL: { name: "Real Brasileiro", symbol: "R$", flag: "🇧🇷" },
  USD: { name: "Dólar Americano", symbol: "$", flag: "🇺🇸" },
  EUR: { name: "Euro", symbol: "€", flag: "🇪🇺" },
  GBP: { name: "Libra Esterlina", symbol: "£", flag: "🇬🇧" },
  JPY: { name: "Iene Japonês", symbol: "¥", flag: "🇯🇵" },
  CHF: { name: "Franco Suíço", symbol: "CHF", flag: "🇨🇭" },
  CAD: { name: "Dólar Canadense", symbol: "CA$", flag: "🇨🇦" },
  AUD: { name: "Dólar Australiano", symbol: "A$", flag: "🇦🇺" },
  NZD: { name: "Dólar Neozelandês", symbol: "NZ$", flag: "🇳🇿" },
  CNY: { name: "Yuan Chinês", symbol: "CN¥", flag: "🇨🇳" },
  INR: { name: "Rúpia Indiana", symbol: "₹", flag: "🇮🇳" },
  KRW: { name: "Won Sul-Coreano", symbol: "₩", flag: "🇰🇷" },
  RUB: { name: "Rublo Rústico/Russo", symbol: "₽", flag: "🇷🇺" },
  MXN: { name: "Peso Mexicano", symbol: "MXN$", flag: "🇲🇽" },
  ARS: { name: "Peso Argentino", symbol: "ARS$", flag: "🇦🇷" },
  CLP: { name: "Peso Chileno", symbol: "CLP$", flag: "🇨🇱" },
  COP: { name: "Peso Colombiano", symbol: "COP$", flag: "🇨🇴" },
  PEN: { name: "Sol Peruano", symbol: "S/.", flag: "🇵🇪" },
  UYU: { name: "Peso Uruguaio", symbol: "UYU$", flag: "🇺🇾" },
  PYG: { name: "Guarani Paraguaio", symbol: "₲", flag: "🇵🇾" },
  BOB: { name: "Boliviano", symbol: "Bs.", flag: "🇧🇴" },
  VES: { name: "Bolívar Venezuelano", symbol: "Bs.S", flag: "🇻🇪" },
  ZAR: { name: "Rand Sul-Africano", symbol: "R", flag: "🇿🇦" },
  TRY: { name: "Lira Turca", symbol: "₺", flag: "🇹🇷" },
  SGD: { name: "Dólar de Singapura", symbol: "S$", flag: "🇸🇬" },
  HKD: { name: "Dólar de Hong Kong", symbol: "HK$", flag: "🇭🇰" },
  SEK: { name: "Coroa Sueca", symbol: "kr", flag: "🇸🇪" },
  NOK: { name: "Coroa Norueguesa", symbol: "kr", flag: "🇳🇴" },
  DKK: { name: "Coroa Dinamarquesa", symbol: "kr", flag: "🇩🇰" },
  PLN: { name: "Zloty Polonês", symbol: "zł", flag: "🇵🇱" },
  ILS: { name: "Novo Shekel Israelense", symbol: "₪", flag: "🇮🇱" },
  AED: { name: "Dirham dos Emiras", symbol: "AED", flag: "🇦🇪" },
  SAR: { name: "Rial Saudita", symbol: "SR", flag: "🇸🇦" },
  THB: { name: "Baht Tailandês", symbol: "฿", flag: "🇹🇭" },
  MYR: { name: "Ringgit Malaio", symbol: "RM", flag: "🇲🇾" },
  IDR: { name: "Rúpia Indonésia", symbol: "Rp", flag: "🇮🇩" },
  PHP: { name: "Peso Filipino", symbol: "₱", flag: "🇵🇭" },
  TWD: { name: "Novo Dólar Taiwanês", symbol: "NT$", flag: "🇹🇼" },
  VND: { name: "Dong Vietnamita", symbol: "₫", flag: "🇻🇳" },
  EGP: { name: "Libra Egípcia", symbol: "EGP", flag: "🇪🇬" },
  MAD: { name: "Dirham Marroquino", symbol: "DH", flag: "🇲🇦" },
  CZK: { name: "Coroa Checa", symbol: "Kč", flag: "🇨🇿" },
  HUF: { name: "Forint Húngaro", symbol: "Ft", flag: "🇭🇺" },
  RON: { name: "Leu Romeno", symbol: "lei", flag: "🇷🇴" },
  BGN: { name: "Lev Búlgaro", symbol: "лв", flag: "🇧🇬" },
  ISK: { name: "Coroa Islandesa", symbol: "kr", flag: "🇮🇸" },
  HRK: { name: "Kuna Croata", symbol: "kn", flag: "🇭🇷" },
  UAH: { name: "Hryvnia Ucraniano", symbol: "₴", flag: "🇺🇦" },
  PKR: { name: "Rúpia Paquistanesa", symbol: "₨", flag: "🇵🇰" },
  KZT: { name: "Tenge Cazaque", symbol: "₸", flag: "🇰🇿" },
  QAR: { name: "Rial Catarense", symbol: "QR", flag: "🇶🇦" },
  HNL: { name: "Lempira Hondurenha", symbol: "L", flag: "🇭🇳" },
  NIO: { name: "Córdoba Nicaraguense", symbol: "C$", flag: "🇳🇮" },
  CRC: { name: "Colón Costarriquenho", symbol: "₡", flag: "🇨🇷" },
  DOP: { name: "Peso Dominicano", symbol: "RD$", flag: "🇩🇴" },
  GTQ: { name: "Quetzal Guatemalteco", symbol: "Q", flag: "🇬🇹" },
  PAB: { name: "Balboa Panamenho", symbol: "B/.", flag: "🇵🇦" },
  JMD: { name: "Dólar Jamaicano", symbol: "J$", flag: "🇯🇲" },
  NGN: { name: "Naira Nigeriana", symbol: "₦", flag: "🇳🇬" },
  KES: { name: "Xelim Queniano", symbol: "KSh", flag: "🇰🇪" },
  GHS: { name: "Cedi Ganês", symbol: "GH₵", flag: "🇬🇭" },
  TZS: { name: "Xelim Tanzaniano", symbol: "TSh", flag: "🇹🇿" },
  UGX: { name: "Xelim Ugandense", symbol: "USh", flag: "🇺🇬" },
  LKR: { name: "Rúpia do Sri Lanka", symbol: "Rs", flag: "🇱🇰" },
  BDT: { name: "Taka de Bangladesh", symbol: "৳", flag: "🇧🇩" },
  NPR: { name: "Rúpia Nepalesa", symbol: "Rs", flag: "🇳🇵" },
  AMD: { name: "Dram Armênio", symbol: "֏", flag: "🇦🇲" },
  GEL: { name: "Lari Georgiano", symbol: "₾", flag: "🇬🇪" },
  AZN: { name: "Manat Azeri", symbol: "₼", flag: "🇦🇿" },
  OMR: { name: "Rial Omanense", symbol: "R.O.", flag: "🇴🇲" },
  BHD: { name: "Dinar Bareinita", symbol: "BD", flag: "🇧🇭" },
  JOD: { name: "Dinar Jordaniano", symbol: "JD", flag: "🇯🇴" },
  KWD: { name: "Dinar Kuwaitiano", symbol: "KD", flag: "🇰🇼" },
  LBP: { name: "Libra Libanesa", symbol: "L.L.", flag: "🇱🇧" },
};

/**
 * Função utilitária para obter os metadados de uma moeda com fallback seguro
 * caso a moeda não esteja listada no dicionário estático.
 */
export function getCurrencyInfo(code: string): Currency {
  const metadata = CURRENCIES_METADATA[code];
  if (metadata) {
    return {
      code,
      ...metadata,
    };
  }

  // Fallback seguro caso a API retorne uma moeda que não está no catálogo
  return {
    code,
    name: `Moeda (${code})`,
    symbol: code,
    flag: "🏳️",
  };
}
