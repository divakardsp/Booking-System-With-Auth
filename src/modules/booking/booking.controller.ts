import type { Request, Response } from "express";
import * as bookingService from "./booking.service.js";
import ApiResponse from "../../common/utils/apiResponse.js";

export const booking = async (req: Request, res: Response) => {
    const { id } = req.user!;
    const { seatId } = req.body;
    const bookingResponse = await bookingService.booking(id, seatId);
    ApiResponse.ok(res, "Ticket booked Successfully", bookingResponse);
};

export const seats = async (req: Request, res: Response) => {
    console.log("Req aayi");
    const seatsResponse = await bookingService.seats();
    console.log(seatsResponse);
    ApiResponse.ok(res, "Seats fetched successfully", seatsResponse);
};
