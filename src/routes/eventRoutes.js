import express from "express";
import { getAllEvents, getUsersByEvent, getUsersForEventWithArrowStatus } from "../controllers/eventController.js";
import { createInteraction } from "../controllers/interactionController.js";


const router = express.Router();

router.get("/test", (req, res) => {
  res.json({ message: "Rota funcionando 🚀" });
});


router.post("/:eventId/interaction", createInteraction);

router.get("/", getAllEvents);

router.get("/:eventId/users/:userId", getUsersForEventWithArrowStatus);

router.get("/:eventId/users", getUsersByEvent);

export default router; 