export function formatMonthYear(date?: string) {
  const dateTime = new Date(date ?? '');

  return dateTime.toLocaleDateString('default', {
    month: 'short',
    year: 'numeric',
  });
}
