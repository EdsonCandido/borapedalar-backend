import { Router } from "express";

import IsAuthenticated from "@/middlewares/IsAuthenticated";
import SessionController from "@/controllers/SessionController";

const router = Router();

const controller = new SessionController();

router.post("/login", controller.login);
router.post("/change", IsAuthenticated(), controller.changePassword);
router.post("/recover", controller.forgotPassword);
router.post("/refresh-token", controller.refreshToken);
router.post(
  "/force-update",
  IsAuthenticated(["admin"]),
  controller.forcerUpdate,
);

export default router;
