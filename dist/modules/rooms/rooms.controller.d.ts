import type { RoomService } from "./rooms.service.js";
import type { ActionController } from "../../types/express.js";
export declare class RoomController {
    private readonly roomService;
    constructor(roomService: RoomService);
    private toRoomDto;
    list: ActionController;
    create: ActionController;
}
//# sourceMappingURL=rooms.controller.d.ts.map