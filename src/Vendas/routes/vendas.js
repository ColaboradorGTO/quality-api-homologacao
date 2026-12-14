import { Router } from 'express';
import VendasControllers from '../controllers/Vendas.js';

const routes = new Router();
routes.get('/listaVendas', VendasControllers.getListaVendas)
routes.get('/movimentacaoSaldo', VendasControllers.getListaVendasSaldo)
routes.get('/rotatividadeVendas', VendasControllers.getListaRotatividade)
routes.get('/listaDetalheVendaCliente', VendasControllers.getListaDetalheVendaCliente)
routes.get('/venda-xml', VendasControllers.getListaVendaXML)
routes.get('/venda-cliente', VendasControllers.getListaVendaClienteGerencia)
routes.get('/vendas-prazo-excedido', VendasControllers.getListaVendasPrazoExcedido);
routes.get('/vendas-gnre', VendasControllers.getListaVendasGnre);
routes.post('/alterar-vendas-prazo-excedido', VendasControllers.postAlterarVendasPrazoExcedido);

export default routes;