import { ok } from "../../utils/http.js";
export class ReservationController {
    reservationService;
    constructor(reservationService) {
        this.reservationService = reservationService;
    }
    toReservationDto(reservation) {
        return {
            id: reservation._id.toString(),
            roomId: reservation.roomId,
            title: reservation.title,
            start: reservation.start.toISOString(),
            end: reservation.end.toISOString(),
            createdBy: reservation.createdBy,
            createdAt: reservation.createdAt,
            updatedAt: reservation.updatedAt,
        };
    }
    list = async (req, res) => {
        const { roomId, from, to } = req.query;
        const reservations = await this.reservationService.list(roomId, from, to);
        res.json({ data: reservations.map(this.toReservationDto) });
    };
    create = async (req, res) => {
        const { roomId, title, start, end, createdBy } = req.body;
        const reservation = await this.reservationService.create(roomId, title, start, end, createdBy);
        res.status(201).json(ok(this.toReservationDto(reservation)));
    };
    update = async (req, res) => {
        const id = req.params.id;
        const { roomId, title, start, end } = req.body;
        const reservation = await this.reservationService.update(id, roomId, title, start, end);
        res.json(ok(this.toReservationDto(reservation)));
    };
    delete = async (req, res) => {
        const id = req.params.id;
        await this.reservationService.delete(id);
        res.json(ok({ message: "Reservation deleted" }));
    };
}
//# sourceMappingURL=reservations.controller.js.map