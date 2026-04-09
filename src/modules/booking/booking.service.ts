
import ApiError from "../../common/utils/apiError.js";
import { db } from "../../db/index.js";
import { bookings } from "../../db/schema/bookings.js";
import { users } from "../../db/schema/users.js";
import { eq, and } from "drizzle-orm";

export const seats = async () => {
    return await db
        .select()
        .from(bookings)
}

export const booking = async (userId: string, seatId: number) => {
    if (!userId || !seatId)
        throw ApiError.badRequest("UserID or SeatId is missing");

    const [user] = await db.select({
        id: users.id,
        name: users.name,
        email: users.email,
        isVerified: users.isVerified
    })
    .from(users)
    .where(eq(users.id, userId));

    if(!user) throw ApiError.unauthorized("Invalid UserID")
    if(! user.isVerified) throw ApiError.unauthorized("Please verify your email")

    return await db.transaction(async (tx) => {
        
        const seat = await tx.select()
            .from(bookings)
            .where(and(
                eq(bookings.id, seatId),
                eq(bookings.isBooked, false)
            ))
            .for('update')

        if(seat.length === 0) throw ApiError.badRequest("This seat is already booked")
        
        const seatRow = seat[0];
        const updatedSeat = await tx.update(bookings)
        .set({
            name: user.name,
            isBooked: true,
        })
        .where(eq(bookings.id, seatRow!.id))
        return updatedSeat
    })
};
