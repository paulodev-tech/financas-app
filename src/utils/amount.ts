/**
 * Converte o valor digitado para número, aceitando os formatos comuns no
 * Brasil: "350", "350,90", "1.234,56" e também "1234.56".
 * Retorna null quando o texto não representa um valor válido.
 */
export function parseAmountInput(raw: string): number | null {
  const text = raw.trim().replace(/^R\$\s*/i, '').replace(/\s/g, '');
  if (!text) return null;

  const normalized = text.includes(',')
    ? text.replace(/\./g, '').replace(',', '.')
    : text;

  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;

  const value = Number(normalized);
  return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : null;
}
