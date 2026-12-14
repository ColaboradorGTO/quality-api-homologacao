import { Router } from 'express';
import CadastroControllers from '../controllers/Cadastro.js';

const cadastroRoutes = new Router();

cadastroRoutes.get('/cadastrar-produto-Pedido', CadastroControllers.getListaProdutoCriadoPedidoCompra)
cadastroRoutes.get('/categoriasProdutos', CadastroControllers.getListaCategoriasProduto)
cadastroRoutes.get('/cadastrarProdutoAvulso', CadastroControllers.getListaProdutosAvulso)
cadastroRoutes.get('/tipoProduto', CadastroControllers.getListaTipoProdutos)
cadastroRoutes.get('/tipoFiscalProduto', CadastroControllers.getListaTipoFiscalProdutos)
cadastroRoutes.get('/categoriasProdutos', CadastroControllers.getListaCategorias)
cadastroRoutes.get('/ncm', CadastroControllers.getListaNCM)
cadastroRoutes.get('/produtoAvulso', CadastroControllers.getListaProdutosAvulso)
cadastroRoutes.get('/consultaProdutos', CadastroControllers.getConsultaProdutos)
cadastroRoutes.get('/nota-fiscal-entrada', CadastroControllers.getListaNotaFiscalEntrada)
cadastroRoutes.get('/cadastro-nfpedido', CadastroControllers.getListaCadastroNFPedido)
cadastroRoutes.get('/uso-principal', CadastroControllers.getListaUsoPrincipal)
cadastroRoutes.get('/pedidos-sem-vinculo-nfe', CadastroControllers.getListaPedidosSemVinculoNFE)
cadastroRoutes.get('/desvincular-pedidos-nfe', CadastroControllers.getListaDesVincularPedidosNFE)
cadastroRoutes.get('/produto-nf-pedidos', CadastroControllers.getListaProdutoNFPedido)
cadastroRoutes.get('/verifica-codBarras-produto', CadastroControllers.getListaVerificaCodBarrasProdutos)
cadastroRoutes.get('/detalhe-produto-pedidos', CadastroControllers.getListaDetalheProdutoPedido)
cadastroRoutes.get('/item-pedido', CadastroControllers.getListaItemPedidoPedido)
cadastroRoutes.put('/item-pedido/:id', CadastroControllers.putItemPedido)
cadastroRoutes.put('/status-produto-avulso/:id', CadastroControllers.putStatusProdutoAvulso)
cadastroRoutes.put('/incluir-produto-avulso/:id', CadastroControllers.putIncluirProdutoAvulso)
cadastroRoutes.put('/nf-avulsa/:id', CadastroControllers.putNFAvulsa)
cadastroRoutes.put('/desvincular-nf-pedido', CadastroControllers.putDesvincularNFPedido)
cadastroRoutes.put('/cancelar-nf-entrada', CadastroControllers.putCancelarNFEntrada)
cadastroRoutes.put('/atualizar-linhas-pedido-sap/:id', CadastroControllers.putAtualizarPedidoSap)
cadastroRoutes.put('/remover-item-referencia-pedido', CadastroControllers.putRemoverItemReferenciaPedido)
cadastroRoutes.post('/vincular-nf-pedido', CadastroControllers.postVincularNFPedido)
cadastroRoutes.post('/finalizar-pedido-cadastro', CadastroControllers.postFinalizarCadastro)
cadastroRoutes.post('/validar-pedido-ajuste-compras', CadastroControllers.postValidarPedidoParaAjusteCompras)
cadastroRoutes.post('/incluir-produtos-pdv', CadastroControllers.postIncluirProdutosPDV)

cadastroRoutes.get('/produtoAvulso', CadastroControllers.getListaProdutosAvulso)
//cadastroRoutes.put('/produtoAvulso/:id', CadastroControllers.getListaTipoFiscalProdutos)
cadastroRoutes.post('/produtoAvulso', CadastroControllers.postDetalheProdutoPedido)

export default cadastroRoutes;