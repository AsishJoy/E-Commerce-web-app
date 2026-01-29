import express from "express";
import * as rh  from "../requesthandler/requesthandler.js";

const router = express.Router();

router.post("/send-otp",rh.sendOtpHandler);
router.post("/verify-otp", rh.verifyOtpHandler);
router.post("/signup", rh.signupHandler);
router.post("/login", rh.loginHandler);



export default router;
