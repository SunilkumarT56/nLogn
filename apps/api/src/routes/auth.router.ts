import express from "express";
import { authenticationHandlerSignupEmail , authenticationHandlerSigninEmail} from "../controller/auth.controller";

const router = express.Router();

router.post("/sign-up/email", authenticationHandlerSignupEmail);
router.post("/sign-in/email", authenticationHandlerSigninEmail);

export { router as authenticationHandler };