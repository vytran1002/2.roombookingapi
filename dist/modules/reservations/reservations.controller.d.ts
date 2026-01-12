import type { ReservationService } from "./reservations.service.js";
import type { ActionController } from "../../types/express.js";
export declare class ReservationController {
    private readonly reservationService;
    constructor(reservationService: ReservationService);
    private toReservationDto;
    list: ActionController;
    create: ActionController;
    update: ActionController;
    delete: ActionController;
}
//# sourceMappingURL=reservations.controller.d.ts.map