import { Router } from 'express';
import ServiceLayerControllers from '../controllers/index.js';

const routes = new Router();

routes.post('/migrar-produto-avulso', ServiceLayerControllers.postMigrarProdutoAvulso)
routes.post('/deposito-integracao', ServiceLayerControllers.postDepositoIntegrarNoSAP)
routes.post('/voucher', ServiceLayerControllers.postVoucher)
routes.post('/adiantamentos-salariais-integracao', ServiceLayerControllers.postIntegrarAdiantamentoSalarial)
routes.post('/quebras-de-caixas-integracao', ServiceLayerControllers.postIntegrarQuebraCaixaSAP)
routes.post('/pix-integracao', ServiceLayerControllers.postIntegrarPagamentoPixSAP)
routes.post('/integrar-despesa', ServiceLayerControllers.postIntegrarDespesaSAP)
routes.post('/incluir-atualizar-produto', ServiceLayerControllers.postMigrarProdutoSAP)
routes.post('/por-codigo-pedido-compra', ServiceLayerControllers.postMigrarPedidoSAP)

export default routes;