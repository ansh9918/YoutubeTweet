import { Router } from "express";
import {
  getSubscribedChannels,
  getChannelSubscribers,
  toggleSubscription,
} from "../controllers/subscription.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router
  .route("/c/:channelId")
  .post(verifyJWT, toggleSubscription)
  .get(getChannelSubscribers);

router.route("/").get(verifyJWT, getSubscribedChannels);

export default router;
