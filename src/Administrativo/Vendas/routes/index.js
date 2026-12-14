import { Router } from 'express';
import AdmVendasControllers from '../controllers/admVendas.js';


const admVendasRoutes = new Router();

admVendasRoutes.get('/lista-venda-cliente', AdmVendasControllers.getListaVendaCliente);
admVendasRoutes.get('/lista-produtos-venda', AdmVendasControllers.getListaProdutosVenda);
admVendasRoutes.get('/lista-venda/:id', AdmVendasControllers.getListaVendasById)
admVendasRoutes.get('/alterar-venda-pagamento', AdmVendasControllers.getListaAlterarVendasPagamento);
admVendasRoutes.get('/venda-ativa', AdmVendasControllers.getListaVendaAtiva);
admVendasRoutes.get('/venda-vendedor-adm', AdmVendasControllers.getVendaVendedorAction);
admVendasRoutes.get('/vendaVendedor', AdmVendasControllers.getVendaVendedor);
admVendasRoutes.get('/venda-total-forma-pagamento', AdmVendasControllers.getRecebimentosFormaPagamento)
admVendasRoutes.get('/venda-total-recebido-periodo-adm', AdmVendasControllers.getListaVendaTotalRecebido)
admVendasRoutes.get('/vendaAtiva', AdmVendasControllers.getVendaAtiva)
admVendasRoutes.get('/vendaContigencia', AdmVendasControllers.getListaVendasContigenciaPorEmpresa)
admVendasRoutes.get('/vendaCanceladaEmpresa', AdmVendasControllers.getVendaCancelada30Minutos)
admVendasRoutes.get('/vendaCancelada', AdmVendasControllers.getVendaCancelada)
admVendasRoutes.get('/vendaCanceladaResumo', AdmVendasControllers.getVendaCanceladaResumo)
admVendasRoutes.get('/listaDetalheVenda', AdmVendasControllers.getListaVendasDetalheAlterar)
admVendasRoutes.get('/resumoVendaConvenio', AdmVendasControllers.getResumoVendaConvenio)
admVendasRoutes.get('/resumoVenda', AdmVendasControllers.getResumoVenda)
admVendasRoutes.get('/recebimento-resumo', AdmVendasControllers.getRetornoListaPagamentoVenda)
admVendasRoutes.get('/resumoVendaConveniodesconto', AdmVendasControllers.getResumoVendaConvenioDesconto)
admVendasRoutes.get('/vendaCanceladaWeb', AdmVendasControllers.getVendaCanceladaWeb)
admVendasRoutes.get('/vendaCanceladaEmitidaPDV', AdmVendasControllers.getVendaCanceladaEmitidaPDV)
admVendasRoutes.get('/vendaAtivaCliente', AdmVendasControllers.getListaClientesVendas)
admVendasRoutes.get('/vendaAtivaResumo', AdmVendasControllers.getVendaAtivaResumo)
admVendasRoutes.get('/vendaAtivaAction', AdmVendasControllers.getVendaAtivaAction)
admVendasRoutes.get('/venda-vendedor-adm', AdmVendasControllers.getVendaVendedorAction)
admVendasRoutes.get('/vendaConvenio', AdmVendasControllers.getVendaConvenio)

admVendasRoutes.put('/alterar-venda-pagamento/:id', AdmVendasControllers.putAlterarVendasPagamento);
admVendasRoutes.put('/atualiza-recebimento-venda/:id', AdmVendasControllers.putAlterarVendaRecebimento);
admVendasRoutes.put('/venda-vendedor/:id', AdmVendasControllers.putVendaVendedor);
admVendasRoutes.post('/venda-cancelamento/:id', AdmVendasControllers.putVendaCancelamento);

admVendasRoutes.post('/alterar-venda-pagamento', AdmVendasControllers.postAlterarVendasPagamento);
admVendasRoutes.post('/alterar-venda-pagamento', AdmVendasControllers.postAlterarVendasPagamento);

export default admVendasRoutes;