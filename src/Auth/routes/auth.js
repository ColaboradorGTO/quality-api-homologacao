import { Router } from 'express';
import AuthentiCationController from '../controllers/Auth.js';


const authRoutes = new Router();


authRoutes.post('/login', AuthentiCationController.login);
authRoutes.post('/hash-senha', AuthentiCationController.criarHashSenha);

export default authRoutes;