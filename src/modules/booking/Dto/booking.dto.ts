import Joi from "joi";
import BaseDto from "../../../common/dto/baseDto.js";

class BookingDto extends BaseDto {
    static schema = Joi.object({
        seatId: Joi.number().integer().positive().required(),
    });
}

export default BookingDto;
