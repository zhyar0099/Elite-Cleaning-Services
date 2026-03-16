import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bookingsRouter from "./bookings";
import expensesRouter from "./expenses";
import contentRouter from "./content";

const router: IRouter = Router();

router.use(healthRouter);
router.use(bookingsRouter);
router.use(expensesRouter);
router.use(contentRouter);

export default router;
