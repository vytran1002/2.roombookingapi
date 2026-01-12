import { ObjectId } from "mongodb";
import type { ReservationDoc } from "./reservations.model.js";
export type ReservationEntity = ReservationDoc & {
    _id: ObjectId;
};
export declare class ReservationDatabase {
    private col;
    list(filter: {
        roomId?: string;
        from?: Date;
        to?: Date;
    }): Promise<ReservationEntity[]>;
    findById(id: string): Promise<ReservationEntity | null>;
    findOverlapping(roomId: string, start: Date, end: Date, excludeId?: string): Promise<ReservationEntity[]>;
    create(doc: ReservationDoc): Promise<ReservationEntity>;
    updateById(id: string, set: Partial<ReservationDoc>): Promise<ReservationEntity | null>;
    deleteById(id: string): Promise<boolean>;
}
//# sourceMappingURL=reservations.database.d.ts.map