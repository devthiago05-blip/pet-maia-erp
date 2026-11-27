import type { PreviousAppointmentService } from "@/types/domain";

const NON_REFERENCE_PRICE_DATES = new Set(["2026-11-27"]);

function normalizeServiceName(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export function isReferencePriceExcludedDate(date?: string | null) {
  return Boolean(date && NON_REFERENCE_PRICE_DATES.has(date));
}

export function buildPreviousServicePriceMap(
  rows: PreviousAppointmentService[],
) {
  const sortedRows = [...rows]
    .filter((row) => !isReferencePriceExcludedDate(row.appointments?.data))
    .sort((first, second) => {
      const firstAppointment = first.appointments;
      const secondAppointment = second.appointments;
      const dateComparison = (secondAppointment?.data || "").localeCompare(
        firstAppointment?.data || "",
      );

      if (dateComparison !== 0) {
        return dateComparison;
      }

      const timeComparison = (secondAppointment?.hora || "").localeCompare(
        firstAppointment?.hora || "",
      );

      if (timeComparison !== 0) {
        return timeComparison;
      }

      return second.id - first.id;
    });
  const prices: Record<string, number> = {};

  for (const row of sortedRows) {
    const key = normalizeServiceName(row.service_name);
    const price = Number(row.price || 0);

    if (!key || prices[key] !== undefined || !Number.isFinite(price)) {
      continue;
    }

    if (price > 0) {
      prices[key] = price;
    }
  }

  return prices;
}
