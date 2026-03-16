import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bookingsRouter from "./bookings";
import expensesRouter from "./expenses";

const router: IRouter = Router();

router.use(healthRouter);
router.use(bookingsRouter);
router.use(expensesRouter);

export default router;
