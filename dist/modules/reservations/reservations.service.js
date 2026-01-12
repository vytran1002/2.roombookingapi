import { ApiError } from "../../utils/http.js";
export class ReservationService {
    reservationDb;
    constructor(reservationDb) {
        this.reservationDb = reservationDb;
    }
    async list(roomId, from, to) {
        const filter = {};
        if (roomId)
            filter.roomId = roomId;
        if (from)
            filter.from = new Date(from);
        if (to)
            filter.to = new Date(to);
        return this.reservationDb.list(filter);
    }
    async getById(id) {
        const reservation = await this.reservationDb.findById(id);
        if (!reservation)
            throw new ApiError(404, { message: "Reservation not found" });
        return reservation;
    }
    async create(roomId, title, start, end, createdBy) {
        const startDate = new Date(start);
        const endDate = new Date(end);
        if (startDate >= endDate) {
            throw new ApiError(400, { message: "Start time must be before end time" });
        }
        // Check for overlapping reservations
        const overlapping = await this.reservationDb.findOverlapping(roomId, startDate, endDate);
        if (overlapping.length > 0) {
            throw new ApiError(409, { message: "Room is already booked for this time slot" });
        }
        const doc = {
            roomId,
            title,
            start: startDate,
            end: endDate,
            createdBy,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        return this.reservationDb.create(doc);
    }
    async update(id, roomId, title, start, end) {
        const startDate = new Date(start);
        const endDate = new Date(end);
        if (startDate >= endDate) {
            throw new ApiError(400, { message: "Start time must be before end time" });
        }
        // Check for overlapping reservations, excluding current
        const overlapping = await this.reservationDb.findOverlapping(roomId, startDate, endDate, id);
        if (overlapping.length > 0) {
            throw new ApiError(409, { message: "Room is already booked for this time slot" });
        }
        const updateData = {
            roomId,
            title,
            start: startDate,
            end: endDate,
            updatedAt: new Date(),
        };
        const updated = await this.reservationDb.updateById(id, updateData);
        if (!updated)
            throw new ApiError(404, { message: "Reservation not found" });
        return updated;
    }
    async delete(id) {
        const deleted = await this.reservationDb.deleteById(id);
        if (!deleted)
            throw new ApiError(404, { message: "Reservation not found" });
    }
}
//# sourceMappingURL=reservations.service.js.map