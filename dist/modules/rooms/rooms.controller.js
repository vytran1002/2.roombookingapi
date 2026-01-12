import { ok } from "../../utils/http.js";
export class RoomController {
    roomService;
    constructor(roomService) {
        this.roomService = roomService;
    }
    toRoomDto(room) {
        return {
            id: room._id.toString(),
            name: room.name,
            capacity: room.capacity,
            createdAt: room.createdAt,
            updatedAt: room.updatedAt,
        };
    }
    list = async (_req, res) => {
        const rooms = await this.roomService.list();
        res.json({ data: rooms.map(this.toRoomDto) });
    };
    create = async (req, res) => {
        const { name, capacity } = req.body;
        const room = await this.roomService.create(name, capacity);
        res.status(201).json(ok(this.toRoomDto(room)));
    };
}
//# sourceMappingURL=rooms.controller.js.map