// פונקציות פורמט להצגת מספרים וסכומים בעברית.

/** מציג עלות לק"מ בשני עשרונים, לדוגמה "1.23 ₪". */
export function formatCostPerKm(value: number): string {
  return `${value.toFixed(2)} ₪`;
}

/** מציג סכום שנתי מעוגל עם פסיקים לאלפים, לדוגמה "12,345 ₪". */
export function formatWholeCurrency(value: number): string {
  return `${Math.round(value).toLocaleString('he-IL')} ₪`;
}

/** מציג מספר עם פסיקים לאלפים, לדוגמה "20,000". */
export function formatThousands(value: number): string {
  return value.toLocaleString('he-IL');
}
