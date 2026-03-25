import { Router } from "express";
import { Login, Signup , Users, seedUsers} from "../controllers/auth.js";
import { authenticate } from "../middlewares/auth/authenticate.js";
import { loginLimiter } from "../middlewares/rateLimiter.js";

const router  = Router();

router.post('/login' , loginLimiter, Login );

router.post('/signup' ,Signup );

router.get('/users' ,Users )

router.get("/seed", seedUsers);

export default router;