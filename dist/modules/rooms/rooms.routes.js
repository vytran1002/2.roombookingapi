import { Router } from "express";
import { RoomDatabase } from "./rooms.database.js";
import { RoomService } from "./rooms.service.js";
import { RoomController } from "./rooms.controller.js";
const router = Router();
const db = new RoomDatabase();
const service = new RoomService(db);
const controller = new RoomController(service);
router.get("/", controller.list);
router.post("/", controller.create);
export const roomRoutes = router;
//# sourceMappingURL=rooms.routes.js.map