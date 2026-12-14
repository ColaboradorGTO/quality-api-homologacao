import { Router } from 'express';
import AdiantamentosControllers from '../controllers/adiantamentos.js';

const FianceiroAdiantamentos = new Router();

FianceiroAdiantamentos.get('/adiantamento-salarial', AdiantamentosControllers.getListaAdiantamentoSalarialFinanceiro)
FianceiroAdiantamentos.get('/lista-caixas-movimento', AdiantamentosControllers.getListaCaixasMovmentoFinanceiro)
FianceiroAdiantamentos.get('/lista-caixas-status', AdiantamentosControllers.getListaCaixaStatus)
FianceiroAdiantamentos.get('/lista-caixas-zerados', AdiantamentosControllers.getListaCaixaZerados)
FianceiroAdiantamentos.put('/atualizacaoAdiantamentoStatus', AdiantamentosControllers.putAdiantamentoStatus)
FianceiroAdiantamentos.get('/listaCaixasMovimentoFinanceiro', AdiantamentosControllers.getListaCaixasMovmentoFinanceiroAdiantamento)
FianceiroAdiantamentos.get('/lista-adiantamento-departamento', AdiantamentosControllers.getListaAdiantamentoDepartamentos)
FianceiroAdiantamentos.get('/pagamento-adiantamento', AdiantamentosControllers.getListaPagamentoAdiantamento)
FianceiroAdiantamentos.put('/fechar-caixas-zerados', AdiantamentosControllers.putFecharCaixaZerado)
FianceiroAdiantamentos.put('/adiantamento-departamento/:id', AdiantamentosControllers.putAdiantamentoDepartamento)
FianceiroAdiantamentos.put('/pagamento-departamento/:id', AdiantamentosControllers.putPagamentoDepartamento)
FianceiroAdiantamentos.post('/adiantamento-departamento', AdiantamentosControllers.postAdiantamentoDepartamento)
FianceiroAdiantamentos.post('/pagamento-departamento', AdiantamentosControllers.postPagamentoDepartamento)
FianceiroAdiantamentos.post('/adiantamento-pendencia', AdiantamentosControllers.postIdentificaoPendencia)
FianceiroAdiantamentos.post('/upload-anexo-adiantamento', uploadAnexo.single('arquivo'), AdiantamentosControllers.postUploadAnexoAdiantamento)
FianceiroAdiantamentos.post('/upload-anexo-adiantamento/token', AdiantamentosControllers.postTokenUploadAnexoAdiantamento)
FianceiroAdiantamentos.get('/download-anexo-adiantamento', AdiantamentosControllers.getDownloadAnexoAdiantamento)

export default FianceiroAdiantamentos;

