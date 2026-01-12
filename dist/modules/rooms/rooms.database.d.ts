import { ObjectId } from "mongodb";
import type { RoomDoc } from "./rooms.model.js";
export type RoomEntity = RoomDoc & {
    _id: ObjectId;
};
export declare class RoomDatabase {
    private col;
    list(): Promise<RoomEntity[]>;
    findById(id: string): Promise<RoomEntity | null>;
    create(doc: RoomDoc): Promise<RoomEntity>;
    updateById(id: string, set: Partial<RoomDoc>): Promise<RoomEntity | null>;
    deleteById(id: string): Promise<boolean>;
}
//# sourceMappingURL=rooms.database.d.ts.map