import { boolean, pgTable, smallserial, varchar } from "drizzle-orm/pg-core";


export const bookings = pgTable("bookings", {
    id: smallserial().primaryKey(),
    name: varchar({length: 255}),
    isBooked: boolean('is_booked').notNull().default(false),
})

