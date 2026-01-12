import type { RoomDatabase, RoomEntity } from "./rooms.database.js";
export declare class RoomService {
    private readonly roomDb;
    constructor(roomDb: RoomDatabase);
    list(): Promise<RoomEntity[]>;
    getById(id: string): Promise<RoomEntity>;
    create(name: string, capacity: number): Promise<RoomEntity>;
}
//# sourceMappingURL=rooms.service.d.ts.map