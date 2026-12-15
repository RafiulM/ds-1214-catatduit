import { describe, expect, it } from "@jest/globals";
import type { TransactionDto } from "@starter/shared/types";
import {
  addDays,
  averagePerDay,
  budgetState,
  buildCsv,
  categoryShares,
  dailyLimitCaption,
  dateLabel,
  dateLong,
  digitsOnly,
  formatAmountInput,
  formatCompact,
  formatNumber,
  formatShort,
  groupTransactions,
  isValidIsoDate,
  monthlyLimitCaption,
  newClientId,
  peakDayOf,
  recapAlert,
  recapState,
  rupiah,
  shiftMonth,
  shortMonthLabel,
  signedRupiah,
  statusLabel,
} from "@/features/finance/format";

function tx(overrides: Partial<TransactionDto> = {}): TransactionDto {
  return {
    id: "tx-1",
    type: "expense",
    amount: 38000,
    note: "Nasi padang",
    transactionDate: "2026-12-15",
    clientId: "client-0001",
    category: {
      id: "cat-1",
      name: "Makan",
      icon: "utensils",
      color: "yellow",
    },
    createdAt: "2026-12-15T05:40:00.000Z",
    updatedAt: "2026-12-15T05:40:00.000Z",
    ...overrides,
  };
}

describe("CatatDuit money formatting", () => {
  it("formats Rupiah with dot thousand separators", () => {
    expect(formatNumber(3240000)).toBe("3.240.000");
    expect(rupiah(3240000)).toBe("Rp3.240.000");
    expect(rupiah(-320000)).toBe("\u2212Rp320.000");
    expect(signedRupiah(878000)).toBe("+Rp878.000");
    expect(signedRupiah(-122000)).toBe("\u2212Rp122.000");
    expect(signedRupiah(0)).toBe("Rp0");
  });

  it("formats compact amounts and quick chips", () => {
    expect(formatCompact(4260000)).toBe("Rp4,26jt");
    expect(formatCompact(150000)).toBe("Rp150rb");
    expect(formatCompact(500)).toBe("Rp500");
    expect(formatShort(10000)).toBe("10rb");
    expect(formatShort(1000000)).toBe("1jt");
    expect(formatShort(5000000)).toBe("5jt");
  });

  it("keeps amount input as digits and shows it grouped", () => {
    expect(digitsOnly("Rp 25.000")).toBe("25000");
    expect(digitsOnly("12a3b4c5")).toBe("12345");
    expect(digitsOnly("999999999999999")).toHaveLength(10);
    expect(formatAmountInput("25000")).toBe("25.000");
    expect(formatAmountInput("")).toBe("");
  });

  it("creates idempotency keys long enough for the API", () => {
    const first = newClientId();
    const second = newClientId();
    expect(first.length).toBeGreaterThanOrEqual(8);
    expect(first.length).toBeLessThanOrEqual(64);
    expect(first).not.toBe(second);
  });
});

describe("CatatDuit dates", () => {
  it("validates calendar dates", () => {
    expect(isValidIsoDate("2026-12-15")).toBe(true);
    expect(isValidIsoDate("2026-02-30")).toBe(false);
    expect(isValidIsoDate("15-12-2026")).toBe(false);
    expect(isValidIsoDate("2026-1-5")).toBe(false);
  });

  it("shifts days and months without drifting", () => {
    expect(addDays("2026-12-15", -1)).toBe("2026-12-14");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
    expect(shiftMonth("2026-12", 1)).toBe("2027-01");
    expect(shiftMonth("2026-01", -1)).toBe("2025-12");
    expect(shortMonthLabel("2026-11")).toBe("Nov 2026");
  });

  it("labels days relative to today", () => {
    expect(dateLabel("2026-12-15", "2026-12-15")).toBe("Hari ini");
    expect(dateLabel("2026-12-14", "2026-12-15")).toBe("Kemarin");
    expect(dateLabel("2026-12-13", "2026-12-15")).toBe("Minggu, 13 Des");
    expect(dateLong("2026-12-15")).toBe("Selasa, 15 Desember 2026");
  });
});

describe("CatatDuit recap and limits", () => {
  it("classifies the monthly recap at 80% and 100%", () => {
    expect(recapState(7500000, 4260000)).toMatchObject({
      level: "safe",
      pct: 57,
      sisa: 3240000,
    });
    expect(recapState(6200000, 5456000)).toMatchObject({
      level: "warn",
      pct: 88,
      sisa: 744000,
    });
    expect(recapState(6000000, 6320000)).toMatchObject({
      level: "over",
      pct: 105,
      sisa: -320000,
    });
    expect(statusLabel("safe")).toBe("Aman");
    expect(statusLabel("warn")).toBe("Waspada");
    expect(statusLabel("over")).toBe("Boncos");
  });

  it("writes boncos warnings only when spending is high", () => {
    expect(recapAlert(7500000, 4260000)).toBeNull();
    expect(recapAlert(6200000, 5456000)).toMatchObject({
      level: "warn",
      title: "Awas boncos!",
    });
    expect(recapAlert(6000000, 6320000)?.message).toContain("Rp320.000");
    expect(recapAlert(0, 50000)?.title).toBe("Boncos bulan ini");
  });

  it("describes daily and monthly limits", () => {
    expect(budgetState(122000, 150000)).toMatchObject({
      level: "warn",
      pct: 81,
    });
    expect(dailyLimitCaption(122000, 150000)).toBe(
      "Hampir mentok! Sisa Rp28.000 lagi hari ini.",
    );
    expect(dailyLimitCaption(122000, 200000)).toContain("Aman");
    expect(dailyLimitCaption(172000, 150000)).toBe(
      "Batas harian lewat Rp22.000. Rem pengeluaran dulu ya.",
    );
    expect(monthlyLimitCaption(4260000, 5500000)).toBe(
      "Terpakai 77% dari batas bulanan. Sisa Rp1.240.000.",
    );
    expect(monthlyLimitCaption(4260000, 4000000)).toBe(
      "Batas bulanan lewat Rp260.000. Yuk tekan pengeluaran bulan ini.",
    );
    expect(budgetState(100000, 0).level).toBe("over");
  });
});

describe("CatatDuit list, chart, and CSV helpers", () => {
  it("groups transactions by date with a net total", () => {
    const groups = groupTransactions([
      tx({ id: "a", amount: 38000 }),
      tx({ id: "b", transactionDate: "2026-12-14", amount: 150000 }),
      tx({
        id: "c",
        transactionDate: "2026-12-15",
        type: "income",
        amount: 500000,
      }),
    ]);
    expect(groups.map((group) => group.date)).toEqual([
      "2026-12-15",
      "2026-12-14",
    ]);
    expect(groups[0].items.map((item) => item.id)).toEqual(["a", "c"]);
    expect(groups[0].net).toBe(462000);
    expect(groups[1].net).toBe(-150000);
  });

  it("finds the peak day and average", () => {
    expect(
      peakDayOf([
        { day: 1, amount: 0 },
        { day: 2, amount: 1250000 },
        { day: 3, amount: 255000 },
      ]),
    ).toEqual({ day: 2, amount: 1250000 });
    expect(peakDayOf([{ day: 1, amount: 0 }])).toBeNull();
    expect(averagePerDay(4260000, 15)).toBe(284000);
    expect(averagePerDay(100, 0)).toBe(0);
  });

  it("splits category shares for the donut", () => {
    const shares = categoryShares([1660000, 1262000, 1338000], 4260000);
    expect(shares[0].offset).toBe(0);
    expect(Math.round(shares[0].pct)).toBe(39);
    expect(shares[2].offset).toBeCloseTo(shares[0].pct + shares[1].pct, 5);
    expect(categoryShares([100], 0)[0].offset).toBe(0);
  });

  it("builds a CSV file with a header and escaped notes", () => {
    const csv = buildCsv([
      tx({ note: "Nasi, es teh" }),
      tx({
        id: "tx-2",
        type: "income",
        amount: 7500000,
        note: 'Gaji "Desember"',
        transactionDate: "2026-12-01",
        category: { id: "cat-2", name: "Gaji", icon: "wallet", color: "mint" },
      }),
    ]);
    const lines = csv.trim().split("\r\n");
    expect(lines[0]).toBe("Tanggal,Jenis,Kategori,Catatan,Nominal");
    expect(lines[1]).toBe(
      '2026-12-15,Pengeluaran,Makan,"Nasi, es teh",38000',
    );
    expect(lines[2]).toBe(
      '2026-12-01,Pemasukan,Gaji,"Gaji ""Desember""",7500000',
    );
  });
});
