import type { RoomService } from "./rooms.service.js";
import { ok } from "../../utils/http.js";
import type { ActionController } from "../../types/express.js";

export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  private toRoomDto(room: any) {
    return {
      id: room._id.toString(),
      name: room.name,
      capacity: room.capacity,
      createdAt: room.createdAt,
      updatedAt: room.updatedAt,
    };
  }

  list: ActionController = async (_req, res) => {
    const rooms = await this.roomService.list();
    res.json({ data: rooms.map(this.toRoomDto) });
  };

  create: ActionController = async (req, res) => {
    const { name, capacity } = req.body;
    const room = await this.roomService.create(name, capacity);
    res.status(201).json(ok(this.toRoomDto(room)));
  };
}