import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { createApp } from "../app";
import { agent, originHeader, signUp } from "./helpers";

const app = createApp();

// Fixed IDs of the built-in categories seeded by the migration.
const FOOD = "11111111-1111-4111-8111-111111111111";
const TRANSPORT = "22222222-2222-4222-8222-222222222222";
const BILLS = "44444444-4444-4444-8444-444444444444";
const SALARY = "77777777-7777-4777-8777-777777777777";
const BONUS = "88888888-8888-4888-8888-888888888888";

type Client = ReturnType<typeof agent>;

async function addTransaction(
  client: Client,
  overrides: Record<string, unknown> = {},
) {
  return client
    .post("/api/transactions")
    .set(originHeader)
    .send({
      categoryId: FOOD,
      type: "expense",
      amount: 38000,
      note: "Nasi padang",
      transactionDate: "2026-12-15",
      clientId: randomUUID(),
      ...overrides,
    });
}

describe("CatatDuit finance API", () => {
  it("requires a real session for every endpoint", async () => {
    const id = randomUUID();
    const client = agent(app);
    for (const [method, url] of [
      ["get", "/api/categories"],
      ["get", "/api/transactions"],
      ["post", "/api/transactions"],
      ["get", `/api/transactions/${id}`],
      ["patch", `/api/transactions/${id}`],
      ["delete", `/api/transactions/${id}`],
      ["get", "/api/summary?month=2026-12"],
      ["get", "/api/budgets"],
      ["put", "/api/budgets"],
      ["get", "/api/preferences"],
      ["patch", "/api/preferences"],
    ] as const) {
      const response = await client[method](url).set(originHeader);
      expect(response.status).toBe(401);
      expect(response.body).toEqual({
        error: { code: "UNAUTHORIZED", message: "Sign in to continue." },
      });
    }
  });

  it("lists built-in categories in display order", async () => {
    const client = agent(app);
    await signUp(client);
    const response = await client.get("/api/categories");
    expect(response.status).toBe(200);
    const names = response.body.data.map(
      (category: { name: string; type: string }) =>
        `${category.type}:${category.name}`,
    );
    expect(names).toEqual([
      "expense:Makan",
      "expense:Transport",
      "expense:Belanja",
      "expense:Tagihan",
      "expense:Hiburan",
      "expense:Lainnya",
      "income:Gaji",
      "income:Bonus",
      "income:Lainnya",
    ]);
    for (const category of response.body.data) {
      expect(category).not.toHaveProperty("userId");
      expect(category.isDefault).toBe(true);
    }
  });

  it("saves transactions idempotently and supports filters, updates, and deletes", async () => {
    const client = agent(app);
    await signUp(client);

    const clientId = randomUUID();
    const created = await addTransaction(client, {
      clientId,
      amount: 38000,
      note: "  Nasi padang + es teh  ",
    });
    expect(created.status).toBe(201);
    const first = created.body.data;
    expect(first).toMatchObject({
      type: "expense",
      amount: 38000,
      note: "Nasi padang + es teh",
      transactionDate: "2026-12-15",
      clientId,
    });
    expect(first.category).toEqual({
      id: FOOD,
      name: "Makan",
      icon: "utensils",
      color: "yellow",
    });
    expect(first).not.toHaveProperty("userId");
    expect(created.headers.location).toBe(`/api/transactions/${first.id}`);

    // The same clientId again returns the same row, not a duplicate.
    const retried = await addTransaction(client, {
      clientId,
      amount: 38000,
      note: "Nasi padang + es teh",
    });
    expect(retried.status).toBe(200);
    expect(retried.body.data.id).toBe(first.id);

    const bensin = (
      await addTransaction(client, {
        categoryId: TRANSPORT,
        amount: 40000,
        note: "Bensin motor",
        transactionDate: "2026-12-13",
      })
    ).body.data;
    const gaji = (
      await addTransaction(client, {
        categoryId: BONUS,
        type: "income",
        amount: 500000,
        note: "Bonus proyek",
        transactionDate: "2026-12-01",
      })
    ).body.data;

    const all = (await client.get("/api/transactions")).body;
    expect(all.data.map((item: { id: string }) => item.id)).toEqual([
      first.id,
      bensin.id,
      gaji.id,
    ]);
    expect(all.meta).toEqual({
      limit: 30,
      offset: 0,
      hasMore: false,
      summary: { count: 3, income: 500000, expense: 78000 },
    });

    const page = (await client.get("/api/transactions?limit=1&offset=1")).body;
    expect(page.data[0].id).toBe(bensin.id);
    expect(page.meta).toEqual({
      limit: 1,
      offset: 1,
      hasMore: true,
      summary: { count: 3, income: 500000, expense: 78000 },
    });

    const searchNote = (
      await client.get("/api/transactions?search=bensin")
    ).body;
    expect(searchNote.data.map((item: { id: string }) => item.id)).toEqual([
      bensin.id,
    ]);
    const searchCategory = (
      await client.get("/api/transactions?search=bonus")
    ).body;
    expect(searchCategory.data.map((item: { id: string }) => item.id)).toEqual(
      [gaji.id],
    );
    expect(
      (
        await client.get(
          `/api/transactions?type=income&categoryId=${BONUS}&from=2026-12-01&to=2026-12-05`,
        )
      ).body.data.map((item: { id: string }) => item.id),
    ).toEqual([gaji.id]);
    expect(
      (await client.get("/api/transactions?from=2026-12-14")).body.data.map(
        (item: { id: string }) => item.id,
      ),
    ).toEqual([first.id]);

    const updated = await client
      .patch(`/api/transactions/${first.id}`)
      .set(originHeader)
      .send({
        amount: 45000,
        note: "Nasi padang + es teh manis",
        categoryId: BILLS,
      });
    expect(updated.status).toBe(200);
    expect(updated.body.data).toMatchObject({
      id: first.id,
      amount: 45000,
      note: "Nasi padang + es teh manis",
      category: { id: BILLS, name: "Tagihan" },
    });

    const mismatch = await client
      .patch(`/api/transactions/${gaji.id}`)
      .set(originHeader)
      .send({ categoryId: FOOD });
    expect(mismatch.status).toBe(422);
    expect(mismatch.body.error.code).toBe("VALIDATION_ERROR");

    const deleted = await client
      .delete(`/api/transactions/${first.id}`)
      .set(originHeader);
    expect(deleted.status).toBe(204);
    expect(deleted.text).toBe("");
    expect((await client.get(`/api/transactions/${first.id}`)).status).toBe(
      404,
    );
    expect(
      (await client.delete(`/api/transactions/${first.id}`).set(originHeader))
        .status,
    ).toBe(404);
  });

  it("aggregates the monthly summary from saved transactions", async () => {
    const client = agent(app);
    await signUp(client);

    await addTransaction(client, {
      amount: 38000,
      note: "Nasi padang",
      transactionDate: "2026-12-15",
    });
    await addTransaction(client, {
      amount: 32000,
      note: "Sate ayam",
      transactionDate: "2026-12-10",
    });
    await addTransaction(client, {
      categoryId: TRANSPORT,
      amount: 40000,
      note: "Bensin",
      transactionDate: "2026-12-02",
    });
    await addTransaction(client, {
      categoryId: FOOD,
      amount: 12000,
      note: "Kopi",
      transactionDate: "2026-11-30",
    });
    await addTransaction(client, {
      categoryId: SALARY,
      type: "income",
      amount: 7500000,
      note: "Gaji Desember",
      transactionDate: "2026-12-01",
    });

    const december = (await client.get("/api/summary?month=2026-12")).body
      .data;
    expect(december.month).toBe("2026-12");
    expect(december.income).toBe(7500000);
    expect(december.expense).toBe(110000);
    expect(december.daily).toHaveLength(31);
    expect(december.daily[0]).toEqual({ day: 1, amount: 0 });
    expect(december.daily[1]).toEqual({ day: 2, amount: 40000 });
    expect(december.daily[9]).toEqual({ day: 10, amount: 32000 });
    expect(december.daily[14]).toEqual({ day: 15, amount: 38000 });
    expect(december.categories).toEqual([
      {
        categoryId: FOOD,
        name: "Makan",
        icon: "utensils",
        color: "yellow",
        amount: 70000,
      },
      {
        categoryId: TRANSPORT,
        name: "Transport",
        icon: "bus-front",
        color: "blue",
        amount: 40000,
      },
    ]);

    const november = (await client.get("/api/summary?month=2026-11")).body
      .data;
    expect(november.expense).toBe(12000);
    expect(november.income).toBe(0);
    expect(november.daily).toHaveLength(30);

    const empty = (await client.get("/api/summary?month=2025-02")).body.data;
    expect(empty).toMatchObject({ income: 0, expense: 0 });
    expect(empty.daily).toHaveLength(28);
    expect(empty.categories).toEqual([]);
  });

  it("stores budget limits and preferences per account", async () => {
    const client = agent(app);
    await signUp(client);

    const initial = (await client.get("/api/budgets")).body.data;
    expect(initial).toEqual([
      { period: "daily", amount: 150000 },
      { period: "monthly", amount: 5500000 },
    ]);

    const daily = await client
      .put("/api/budgets")
      .set(originHeader)
      .send({ period: "daily", amount: 200000 });
    expect(daily.status).toBe(200);
    expect(daily.body.data).toEqual({ period: "daily", amount: 200000 });

    await client
      .put("/api/budgets")
      .set(originHeader)
      .send({ period: "monthly", amount: 4000000 });
    expect((await client.get("/api/budgets")).body.data).toEqual([
      { period: "daily", amount: 200000 },
      { period: "monthly", amount: 4000000 },
    ]);

    expect((await client.get("/api/preferences")).body.data).toEqual({
      reminderEnabled: true,
    });
    const changed = await client
      .patch("/api/preferences")
      .set(originHeader)
      .send({ reminderEnabled: false });
    expect(changed.status).toBe(200);
    expect(changed.body.data).toEqual({ reminderEnabled: false });
    expect((await client.get("/api/preferences")).body.data).toEqual({
      reminderEnabled: false,
    });
  });

  it("isolates accounts and rejects submitted owners", async () => {
    const owner = agent(app);
    await signUp(owner);
    const transaction = (
      await addTransaction(owner, { amount: 99000, note: "Rahasia" })
    ).body.data;
    await owner
      .put("/api/budgets")
      .set(originHeader)
      .send({ period: "daily", amount: 300000 });
    await owner
      .patch("/api/preferences")
      .set(originHeader)
      .send({ reminderEnabled: false });

    const stranger = agent(app);
    await signUp(stranger);
    expect((await stranger.get("/api/transactions")).body.data).toEqual([]);
    expect((await stranger.get("/api/summary?month=2026-12")).body.data).toMatchObject(
      { income: 0, expense: 0, categories: [] },
    );
    expect((await stranger.get("/api/budgets")).body.data).toEqual([
      { period: "daily", amount: 150000 },
      { period: "monthly", amount: 5500000 },
    ]);
    expect((await stranger.get("/api/preferences")).body.data).toEqual({
      reminderEnabled: true,
    });

    for (const method of ["get", "patch", "delete"] as const) {
      const owned = await stranger[method](
        `/api/transactions/${transaction.id}`,
      )
        .set(originHeader)
        .send(method === "patch" ? { note: "Stolen" } : undefined);
      const absent = await stranger[method](`/api/transactions/${randomUUID()}`)
        .set(originHeader)
        .send(method === "patch" ? { note: "Stolen" } : undefined);
      expect(owned.status).toBe(404);
      expect(owned.body).toEqual(absent.body);
    }
    expect(
      (
        await stranger
          .post("/api/transactions")
          .set(originHeader)
          .send({
            categoryId: FOOD,
            type: "expense",
            amount: 5000,
            note: "x",
            transactionDate: "2026-12-15",
            clientId: randomUUID(),
            userId: "someone-else",
          })
      ).status,
    ).toBe(422);
    expect(
      (
        await owner.get(`/api/transactions/${transaction.id}`)
      ).body.data.note,
    ).toBe("Rahasia");
  });

  it("rejects invalid input, bad IDs, wrong categories, and unsafe origins", async () => {
    const client = agent(app);
    await signUp(client);

    const base = {
      categoryId: FOOD,
      type: "expense",
      amount: 10000,
      note: "Valid",
      transactionDate: "2026-12-15",
      clientId: randomUUID(),
    };
    for (const override of [
      { amount: 0 },
      { amount: -5 },
      { amount: "10000" },
      { transactionDate: "2026-02-30" },
      { transactionDate: "15-12-2026" },
      { clientId: "short" },
      { note: "x".repeat(161) },
      { categoryId: "not-a-uuid" },
      { unexpected: true },
    ]) {
      const response = await client
        .post("/api/transactions")
        .set(originHeader)
        .send({ ...base, ...override });
      expect(response.status).toBe(422);
      expect(response.body.error.code).toBe("VALIDATION_ERROR");
    }

    const mismatch = await addTransaction(client, {
      categoryId: SALARY,
      type: "expense",
    });
    expect(mismatch.status).toBe(422);
    const unknownCategory = await addTransaction(client, {
      categoryId: randomUUID(),
    });
    expect(unknownCategory.status).toBe(404);

    expect((await client.get("/api/transactions/not-a-uuid")).status).toBe(422);
    expect(
      (
        await client
          .patch(`/api/transactions/${randomUUID()}`)
          .set(originHeader)
          .send({})
      ).status,
    ).toBe(422);
    for (const query of [
      "limit=101",
      "limit=0",
      "offset=-1",
      "type=transfer",
      "from=2026-12-10&to=2026-12-01",
      "categoryId=nope",
    ])
      expect((await client.get(`/api/transactions?${query}`)).status).toBe(422);
    for (const month of ["2026-13", "2026-00", "2026-1", "desember"])
      expect((await client.get(`/api/summary?month=${month}`)).status).toBe(
        422,
      );
    expect((await client.get("/api/summary")).status).toBe(422);

    for (const [method, url, body] of [
      ["post", "/api/transactions", { ...base, amount: -1 }],
      ["put", "/api/budgets", { period: "daily", amount: 0 }],
      ["put", "/api/budgets", { period: "weekly", amount: 1000 }],
      [
        "patch",
        "/api/preferences",
        { reminderEnabled: "yes" },
      ],
      ["patch", "/api/preferences", { reminderEnabled: false, extra: 1 }],
    ] as const) {
      const response = await client[method](url).set(originHeader).send(body);
      expect(response.status).toBe(422);
    }

    for (const headers of [
      { Origin: "https://untrusted.example" },
      {},
      { ...originHeader, "Sec-Fetch-Site": "cross-site" },
      { "expo-origin": "otherapp://" },
    ]) {
      const create = await client
        .post("/api/transactions")
        .set(headers)
        .send(base);
      expect(create.status).toBe(403);
      expect(create.body.error.code).toBe("FORBIDDEN_ORIGIN");
      const budget = await client
        .put("/api/budgets")
        .set(headers)
        .send({ period: "daily", amount: 100000 });
      expect(budget.status).toBe(403);
    }
    expect((await client.get("/api/transactions")).body.data).toEqual([]);
  });
});
