import { Router } from 'express';
import FuncionariosControllers from '../controllers/index.js';

const routes = new Router();

// routes.get('/listaFuncionariosEmpresa', FuncionariosControllers.getListaFuncionariosEmpresa)
routes.get('/autorizarVoucher', FuncionariosControllers.getAutorizacaoVoucherFuncionarios)
routes.get('/funcionarioAtivoPorEmpresa', FuncionariosControllers.getListaFuncionariosAtivos)
routes.get('/todos-funcionario', FuncionariosControllers.getListaTodosFuncionarios)
routes.get('/adiantamentoFuncionario', FuncionariosControllers.getAdiantamentoFuncionario)
routes.get('/todosFuncionarios', FuncionariosControllers.getAllFuncionarios)

export default routes;