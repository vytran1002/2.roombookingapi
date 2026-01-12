import type { ReservationDatabase, ReservationEntity } from "./reservations.database.js";
export declare class ReservationService {
    private readonly reservationDb;
    constructor(reservationDb: ReservationDatabase);
    list(roomId?: string, from?: string, to?: string): Promise<ReservationEntity[]>;
    getById(id: string): Promise<ReservationEntity>;
    create(roomId: string, title: string, start: string, end: string, createdBy: string): Promise<ReservationEntity>;
    update(id: string, roomId: string, title: string, start: string, end: string): Promise<ReservationEntity>;
    delete(id: string): Promise<void>;
}
//# sourceMappingURL=reservations.service.d.ts.map