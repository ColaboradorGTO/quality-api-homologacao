import { Router } from 'express';
import MetasControllers from '../controller/MetaController.js';

const routes = new Router();

routes.get('/listaMetaVendas', MetasControllers.getListaMetasGrupo)
routes.get('/meta-vendas', MetasControllers.getListaMetasVendas)
routes.get('/meta-vendas-resumida', MetasControllers.getListaMetasVendasResumida)
routes.get('/meta-vendas-estrutura', MetasControllers.getListaMetasVendasEstrutura)
routes.get('/meta-vendas-lojas', MetasControllers.getListaMetasVendasLojas)
routes.get('/detalhe-metas-loja', MetasControllers.getListaDetalheMetasLojas)
routes.get('/metas-colaborador', MetasControllers.getListaMetasColaborador)
routes.get('/meta-secao-calcado', MetasControllers.getListaMetasCalcados)
routes.get('/meta-secao-cmb', MetasControllers.getListaMetasCMB)
routes.get('/meta-secao-feminino', MetasControllers.getListaMetasFeminino)
routes.get('/meta-secao-infantil', MetasControllers.getListaMetasInfantil)
routes.get('/meta-secao-masculino', MetasControllers.getListaMetasMasculino)
routes.get('/funcionario-metas', MetasControllers.getListaFuncionarioMetas)
routes.put('/delete-meta/:id', MetasControllers.putDeleteMeta)
routes.put('/delete-meta-colaborador/:id', MetasControllers.putDeleteMetaColaborador)
routes.post('/cadastrar-metas-lojas', MetasControllers.postCadastrarMetasLoja)
routes.post('/cadastrar-metas-colaborador', MetasControllers.postCadastrarMetasColaborador)

export default routes;