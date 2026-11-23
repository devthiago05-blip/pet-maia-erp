function padDateTimePart(value: number) {
  return String(value).padStart(2, "0");
}

export function formatLocalDateInput(date: Date) {
  const year = date.getFullYear();
  const month = padDateTimePart(date.getMonth() + 1);
  const day = padDateTimePart(date.getDate());

  return `${year}-${month}-${day}`;
}

export function formatLocalTimeInput(date: Date) {
  const hours = padDateTimePart(date.getHours());
  const minutes = padDateTimePart(date.getMinutes());

  return `${hours}:${minutes}`;
}

export function getCurrentLocalDateTime(date = new Date()) {
  return {
    date: formatLocalDateInput(date),
    time: formatLocalTimeInput(date),
  };
}
