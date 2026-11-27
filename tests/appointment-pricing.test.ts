import { describe, expect, it } from "vitest";

import {
  buildPreviousServicePriceMap,
  isReferencePriceExcludedDate,
} from "@/lib/appointment-pricing";
import type { PreviousAppointmentService } from "@/types/domain";

function previousService(
  id: number,
  serviceName: string,
  price: number,
  date: string,
  time: string,
): PreviousAppointmentService {
  return {
    id,
    appointment_id: id,
    service_name: serviceName,
    price,
    appointments: {
      id,
      pet_id: 1,
      status: "Finalizado",
      data: date,
      hora: time,
    },
  };
}

describe("appointment reference pricing", () => {
  it("does not use Black Friday prices as the next bath reference", () => {
    const prices = buildPreviousServicePriceMap([
      previousService(3, "Banho", 25, "2026-11-27", "15:00"),
      previousService(2, "Banho", 40, "2026-11-20", "10:00"),
      previousService(1, "Hidratação", 15, "2026-11-20", "10:00"),
    ]);

    expect(prices).toEqual({ banho: 40, hidratacao: 15 });
  });

  it("falls back to the service table when only a promotional price exists", () => {
    const prices = buildPreviousServicePriceMap([
      previousService(1, "Banho", 25, "2026-11-27", "09:00"),
    ]);

    expect(prices).toEqual({});
  });

  it("limits the exception to the 2026 Black Friday date", () => {
    expect(isReferencePriceExcludedDate("2026-11-27")).toBe(true);
    expect(isReferencePriceExcludedDate("2026-11-28")).toBe(false);
  });
});
