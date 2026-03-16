import { Router } from "express";
import { db, bookingsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "sj-admin-2024";

function requireAdmin(req: any, res: any, next: any) {
  const auth = req.headers["x-admin-password"];
  if (auth !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

router.post("/bookings", async (req, res) => {
  try {
    const { name, phone, email, service, message } = req.body;
    if (!name || !phone || !email || !service) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const [booking] = await db
      .insert(bookingsTable)
      .values({ name, phone, email, service, message: message || null })
      .returning();
    return res.status(201).json({ success: true, booking });
  } catch (err) {
    console.error("Error creating booking:", err);
    return res.status(500).json({ error: "Failed to save booking" });
  }
});

router.get("/bookings", requireAdmin, async (_req, res) => {
  try {
    const bookings = await db
      .select()
      .from(bookingsTable)
      .orderBy(desc(bookingsTable.createdAt));
    return res.json({ bookings });
  } catch (err) {
    console.error("Error fetching bookings:", err);
    return res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

router.patch("/bookings/:id/read", requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db
      .update(bookingsTable)
      .set({ isRead: true })
      .where(eq(bookingsTable.id, id));
    return res.json({ success: true });
  } catch (err) {
    console.error("Error updating booking:", err);
    return res.status(500).json({ error: "Failed to update booking" });
  }
});

router.delete("/bookings/:id", requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(bookingsTable).where(eq(bookingsTable.id, id));
    return res.json({ success: true });
  } catch (err) {
    console.error("Error deleting booking:", err);
    return res.status(500).json({ error: "Failed to delete booking" });
  }
});

export default router;
