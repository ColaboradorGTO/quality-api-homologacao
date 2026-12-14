import { Router } from 'express';
import AlteracaoPrecoControllers from '../controllers/index.js';

const GerenciaAlteracaoPreco = new Router();

GerenciaAlteracaoPreco.get('/listaAlteracaoPreco', AlteracaoPrecoControllers.getListaAlteracaoPreco)
GerenciaAlteracaoPreco.get('/vendas-digitais', AlteracaoPrecoControllers.getVendasDigitais)

export default GerenciaAlteracaoPreco;