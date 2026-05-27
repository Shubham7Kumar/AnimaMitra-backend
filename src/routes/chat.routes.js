import { Router } from "express";
import { MessageToAI } from "../controllers/chat.controllers.js";

const router = Router();

router.post("/chat",MessageToAI);

export default router;