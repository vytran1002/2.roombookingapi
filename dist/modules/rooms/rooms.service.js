import { ApiError } from "../../utils/http.js";
export class RoomService {
    roomDb;
    constructor(roomDb) {
        this.roomDb = roomDb;
    }
    async list() {
        return this.roomDb.list();
    }
    async getById(id) {
        const room = await this.roomDb.findById(id);
        if (!room)
            throw new ApiError(404, { message: "Room not found" });
        return room;
    }
    async create(name, capacity) {
        if (!name || name.trim() === "") {
            throw new ApiError(400, { message: "Room name is required" });
        }
        if (capacity <= 0) {
            throw new ApiError(400, { message: "Capacity must be greater than 0" });
        }
        const doc = {
            name: name.trim(),
            capacity,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        return this.roomDb.create(doc);
    }
}
//# sourceMappingURL=rooms.service.js.map