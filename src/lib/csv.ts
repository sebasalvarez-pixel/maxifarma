/**
 * CSV compatible con Excel (BOM UTF-8, separador «;» usual en es-CO).
 * Neutraliza inyección de fórmulas: celdas que inician con = + - @ se prefijan con '.
 */
export function toCsv(rows: Record<string, unknown>[], sep = ";") {
  if (rows.length === 0) return "﻿";
  const headers = Object.keys(rows[0]);
  const cell = (v: unknown) => {
    let s = v instanceof Date ? v.toISOString() : v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[";\n\r,]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + [headers.join(sep), ...rows.map((r) => headers.map((h) => cell(r[h])).join(sep))].join("\r\n");
}
