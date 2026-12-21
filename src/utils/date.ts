const longDate = new Intl.DateTimeFormat("es-VE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const shortDate = new Intl.DateTimeFormat("es-VE", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function toDate(value: Date | string): Date {
  if (value instanceof Date) return value;
  const withTime = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? `${value}T12:00:00Z`
    : value;
  return new Date(withTime);
}

export function formatDate(value?: Date | string): string {
  if (!value) return "Por definir";
  return longDate.format(toDate(value));
}

export function formatShortDate(value?: Date | string): string {
  if (!value) return "Fecha por definir";
  return shortDate.format(toDate(value));
}
