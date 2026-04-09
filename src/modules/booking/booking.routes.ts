import { Router } from "express";
import * as bookingsController from "./booking.controller.js";
import { authenticate } from "../auth/auth.middleware.js";
import validate from "../../common/middleware/validate.middleware.js";
import BookingDto from "./Dto/booking.dto.js";

const router = Router();

router.get("/seats", authenticate, bookingsController.seats);
router.put(
    "/booking-seats",
    authenticate,
    validate(BookingDto),
    bookingsController.booking,
);

export default router;
