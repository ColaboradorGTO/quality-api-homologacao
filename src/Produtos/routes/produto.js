import { Router } from 'express';
import ProdutoControllers from '../controllers/Produtos.js';

const routes = new Router();

routes.get('/produtoQuality', ProdutoControllers.getListaProdutosLojaQuality)
routes.get('/produtoSap', ProdutoControllers.getListaProdutosLojaSap)
routes.get('/produto-preco', ProdutoControllers.getListaProdutosPrecoInformatica)
routes.get('/grupoProdutoSap', ProdutoControllers.getListaGrupoProdutoSap)
routes.get('/produtoInformatica', ProdutoControllers.getListaProdutosInformaticaQuality)
routes.get('/listaProdutos', ProdutoControllers.getListaProdutos)
routes.get('/listaGrade', ProdutoControllers.getListaGrade)
routes.get('/listas-de-precos-sap', ProdutoControllers.ListaProdutosEtiqueta)
routes.get('/responsaveisAlteracaoPrecos', ProdutoControllers.getListaResponsavelAlteracaoPreco)
routes.get('/lista-produtos-etiqueta-sap', ProdutoControllers.ListaProdutosEtiquetagem)
routes.get('/lista-pedidos', ComprasControllers.getListaPedidos)
routes.get('/parceiro-negocio', ProdutoControllers.getListaParceiroNegocio)
routes.get('/produtoQuality', ProdutoControllers.getListaProdutosLojaQuality)
routes.get('/alteracoes-de-precos-resumo', ProdutoControllers.getListaAlteracaoPrecoResumo)
routes.get('/alteracoes-de-precos-detalhes', ProdutoControllers.getListaAlteracaoPrecoDetalhe)
routes.get('/grupo-estrutura-mercadologica', ProdutoControllers.getProdutosEstruturaMercadologica)
routes.get('/subgrupo-estrutura-mercadologica', ProdutoControllers.getProdutosSubGrupoEstruturaMercadologica)
routes.get('/produtos-cadastrados-avulso', ProdutoControllers.getListaProdutosCadastradosAvulso)
routes.get('/busca-produtos-para-alterar', ProdutoControllers.getListaProdutosParaAlterar)
routes.get('/detalhe-promocao-produto-clube', ProdutoControllers.getListaDetalhePromocaoPrecoClube)
routes.put('/alteracoes-de-precos-resumo/:id', ProdutoControllers.putAlteracoesPrecoProduto)
routes.put('/produto-avulso/:id', ProdutoControllers.putProdutoAvulso) 
routes.post('/criar-produto-avulso', ProdutoControllers.postProdutoAvulso) 
routes.post('/alteracao-preco-produto', ProdutoControllers.postAlteracoesPrecoProduto)
routes.get('/produto-preco-clube-promocao', ProdutoControllers.getProdutoPrecoClubePromocao)
routes.get('/promocao-produto-clube', ProdutoControllers.getPromocaoProdutoClube)
routes.get('/produto-preco-clube-produtos', ProdutoControllers.getProdutoPrecoClube)
routes.put('/produto-preco-clube/:id', ProdutoControllers.putAlteracoesProdutoPrecoClube) 
routes.post('/criar-promocao-produto-clube', ProdutoControllers.postAlteracoesPrecoProdutoClube)
routes.put('/promocao-produto-clube/:id', ProdutoControllers.putPromocoesPrecoProdutoClube)
routes.post('/produto-preco-clube-produtos', ProdutoControllers.postProdutosPrecoClube)


export default routes;