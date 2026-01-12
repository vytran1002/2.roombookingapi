import { ApiError } from "../../utils/http.js";
import type { RoomDatabase, RoomEntity } from "./rooms.database.js";
import type { RoomDoc } from "./rooms.model.js";

export class RoomService {
  constructor(private readonly roomDb: RoomDatabase) {}

  async list(): Promise<RoomEntity[]> {
    return this.roomDb.list();
  }

  async getById(id: string): Promise<RoomEntity> {
    const room = await this.roomDb.findById(id);
    if (!room) throw new ApiError(404, { message: "Room not found" });
    return room;
  }

  async create(name: string, capacity: number): Promise<RoomEntity> {
    if (!name || name.trim() === "") {
      throw new ApiError(400, { message: "Room name is required" });
    }
    if (capacity <= 0) {
      throw new ApiError(400, { message: "Capacity must be greater than 0" });
    }

    const doc: RoomDoc = {
      name: name.trim(),
      capacity,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return this.roomDb.create(doc);
  }
}