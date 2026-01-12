import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { roomRoutes } from "./modules/rooms/rooms.routes.js";
import { reservationRoutes } from "./modules/reservations/reservations.routes.js";
export function createApp() {
    const app = express();
    app.use(express.json({ limit: "1mb" }));
    app.use(cookieParser());
    app.get("/health", (_req, res) => {
        res.json({ ok: true });
    });
    app.use("/api/auth", authRoutes);
    app.use("/api/rooms", roomRoutes);
    app.use("/api/reservations", reservationRoutes);
    app.use(errorMiddleware);
    app.use(cors({ origin: true, credentials: true }));
    return app;
}
//# sourceMappingURL=app.js.map