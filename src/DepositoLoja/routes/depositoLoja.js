import { Router } from 'express';
import DepositosLojaControllers from '../controllers/DepositosLoja.js';

const routes = new Router();

routes.get('/depositosLoja', DepositosLojaControllers.getListaDepositosLojaEmpresa)
routes.get('/deposito-loja-empresa', DepositosLojaControllers.getListaDepositosLojaEmpresa)
routes.get('/produtoSap', DepositosLojaControllers.getListaProdutosLojaSap)
routes.put('/atualizar-deposito-loja', DepositosLojaControllers.putListaDepositosLoja)
routes.put('/atualizacao-status-conferido/:id', DepositosLojaControllers.putAtualizarStatusConferido)
routes.put('/deposito-loja-atualizacao-status/:id', DepositosLojaControllers.putAtualizarStatusDepositoLoja)
routes.post('/cadastrar-deposito-loja', DepositosLojaControllers.postDepositoLoja)

export default routes;