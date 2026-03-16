import { Router } from "express";
import { db, expensesTable, bookingsTable } from "@workspace/db";
import { eq, desc, sum } from "drizzle-orm";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "sj-admin-2024";

function requireAdmin(req: any, res: any, next: any) {
  const auth = req.headers["x-admin-password"];
  if (auth !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

router.get("/expenses", requireAdmin, async (_req, res) => {
  try {
    const expenses = await db
      .select({
        id: expensesTable.id,
        bookingId: expensesTable.bookingId,
        description: expensesTable.description,
        amount: expensesTable.amount,
        category: expensesTable.category,
        date: expensesTable.date,
        createdAt: expensesTable.createdAt,
        bookingName: bookingsTable.name,
        bookingService: bookingsTable.service,
      })
      .from(expensesTable)
      .leftJoin(bookingsTable, eq(expensesTable.bookingId, bookingsTable.id))
      .orderBy(desc(expensesTable.date));
    return res.json({ expenses });
  } catch (err) {
    console.error("Error fetching expenses:", err);
    return res.status(500).json({ error: "Failed to fetch expenses" });
  }
});

router.post("/expenses", requireAdmin, async (req, res) => {
  try {
    const { bookingId, description, amount, category, date } = req.body;
    if (!description || !amount || !date) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const [expense] = await db
      .insert(expensesTable)
      .values({
        bookingId: bookingId ? Number(bookingId) : null,
        description,
        amount: String(amount),
        category: category || "other",
        date,
      })
      .returning();
    return res.status(201).json({ success: true, expense });
  } catch (err) {
    console.error("Error creating expense:", err);
    return res.status(500).json({ error: "Failed to save expense" });
  }
});

router.delete("/expenses/:id", requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(expensesTable).where(eq(expensesTable.id, id));
    return res.json({ success: true });
  } catch (err) {
    console.error("Error deleting expense:", err);
    return res.status(500).json({ error: "Failed to delete expense" });
  }
});

export default router;
