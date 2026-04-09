import { drizzle } from "drizzle-orm/node-postgres";
import * as users from "./schema/users.js";
import * as bookings from "./schema/bookings.js"

const schema = {
    ...users,
    ...bookings
}

export const db = drizzle(process.env.DATABASE_URL!, { schema });
