import axios from "axios";
import 'dotenv/config';
const url = process.env.API_URL;
import atualizarStatusPedidoSchema from "../schema/atualizarStatusPedido.js";
import atualizarDetalhePedidoSchema from "../schema/atualizarDetalhePedido.js";
import atualizarDistribuicaoHistoricoSchema from "../schema/atualizarDistribuicaoHistorico.js";
import cancelarPedidoSchema from "../schema/cancelarPedido.js";
import atualizarFinalizandoPedidoSchema from "../schema/finalizarPedido.js";
import reativarPedidoSchema from "../schema/reativarPedido.js";
import atualizarPedidoSchema from "../schema/atualizarPedido.js";
import atualizarStatusProdutoPedidoSchema from "../schema/atualizarStatusProdutoPedido.js";
import atualizarFornecedorSchema from "../schema/atualizarFornecedor.js";
import atualizarFornecedorFabricanteSchema from "../schema/atualizarFornecedorFabricante.js";
import criarFornecedorFabricanteSchema from "../schema/criarFornecedorFabricante.js";
import atualizarFabricanteFornecedorSchema from "../schema/atualizarFabricanteFornecedor.js";
import atualizarFabricanteSchema from "../schema/atualizarFabricante.js";
import atualizarCategoriaPedidosSchema from "../schema/atualizarCategoriaPedidos.js";
import atualizarTipoTecidoSchema from "../schema/atualizarTipoTecido.js";
import atualizarEstilosSchema from "../schema/atualizarEstilos.js";
import atualizarCoresSchema from "../schema/atualizarCores.js";
import atualizarUnidadeMedidaSchema from "../schema/atualizarUnidadeMedida.js";
import atualizarGrupoEstruturaSchema from "../schema/atualizarGrupoEstrutura.js";
import atualizarSubGrupoEstruturaSchema from "../schema/atualizarSubGrupoEstrutura.js";
import atualizarCondicaoPagamentoSchema from "../schema/atualizarCondicaoPagamento.js";
import atualizarTransportadorSchema from "../schema/atualizarTransportador.js";
import atualizarImagemSchema from "../schema/atualizarImagem.js";
import atualizarImagemProdutoSchema from "../schema/atualizarImagemProduto.js";
import atualizarDistribuicaoHistoricoADMSchema from "../schema/atualizarDistribuicaoHistoricoADM.js";
import atualizarAndamentoPedidoSchema from "../schema/atualizarAndamentoPedido.js";

import criarDetalhePedidoSchema from "../schema/criarDetalhePedido.js";
import criarEstiloSchema from "../schema/criarEstilo.js";
import criarCoresSchema from "../schema/criarCores.js";
import criarUnidadeMedidaSchema from "../schema/criarUnidadeMedida.js";
import criarSubGrupoEstruturaSchema from "../schema/criarSubGrupoEstrutura.js";
import criarGrupoEstruturaSchema from "../schema/criarGrupoEstrutura.js";
import criarVinculoTamanhoCategoriaSchema from "../schema/criarVinculoTamanhoCategoria.js";
import criarCondicaoPagamentoSchema from "../schema/criarCondicaoPagamento.js";
import criarTransportadorSchema from "../schema/criarTransportador.js";
import criarFabricanteSchema from "../schema/criarFabricante.js";
import criarFabricanteFornecedorSchema from "../schema/criarFabricanteFornecedor.js";
import criarFornecedorSchema from "../schema/criarFornecedor.js";
import criarImagemProdutoSchema from "../schema/criarImagemProduto.js";

import { ComprasClient } from "../client/index.js";
import { ComprasService } from "../services/index.js";
import criarCategoriaPedidosSchema from "../schema/criarCategoriaPedidos.js";
import atualizarPromocaoSchema from "../schema/atualizarPromocao.js";
import criarPromocaoSchema from "../schema/criarPromocao.js";
const comprasClient = new ComprasClient(process.env.API_URL);
const comprasService = new ComprasService(comprasClient);

class ComprasControllers {

    async getListaTodosPedidos(req, res) {
        let { dataPesquisaInicio, dataPesquisaFim } = req.query;
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        try {
            const apiUrl = `${url}/api/compras/lista_pedidos.xsjs?pageSize=1000&dataPesquisaInicio=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTodosPedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTodosPedidos" });
        }
    }

    async getListaPedidosDetalhado(req, res) {
        let { dataPesquisaInicio, dataPesquisaFim, idFornecedor, idMarca, idPedido, idFabricante } = req.query;
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        idFornecedor = idFornecedor ? idFornecedor : '';
        idMarca = idMarca ? idMarca : '';
        idPedido = idPedido ? idPedido : '';
        idFabricante = idFabricante ? idFabricante : '';
         
        try {
            const apiUrl = `${url}/api/compras/lista_pedidos_detalhado.xsjs?pageSize=500&dataPesquisaInicio=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}&idFornPesquisa=${idFornecedor}&idMarcaPesquisa=${idMarca}&idpedido=${idPedido}&idFabPesquisa=${idFabricante}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaPedidosDetalhado:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaPedidosDetalhado" });
        }
    }
    async getListaDetalhePedidos(req, res) {
        let { idPedido, idDetalhePedido, dsProduto, refProduto, somenteGradeAtiva, dataPesquisaInicio, dataPesquisaFim, streposicao, sttransformado, page, pageSize } = req.query;
        idPedido = idPedido ? idPedido : '';
        idDetalhePedido = idDetalhePedido ? idDetalhePedido : '';
        dsProduto = dsProduto ? dsProduto : '';
        refProduto = refProduto ? refProduto : '';
        somenteGradeAtiva = somenteGradeAtiva ? somenteGradeAtiva : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        streposicao = streposicao ? streposicao : '';
        sttransformado = sttransformado ? sttransformado : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/compras/lista_detalhepedidos.xsjs?idpedido=${idPedido}&id=${idDetalhePedido}&dsProduto=${dsProduto}&refProduto=${refProduto}&somenteGradeAtiva=${somenteGradeAtiva}&dataPesquisaInicio=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}&streposicao=${streposicao}&sttransformado=${sttransformado}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaDetalhePedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaDetalhePedidos" });
        }
    }

    async getListaPedidoDetalhado(req, res) {
        let { idPedido, page, pageSize } = req.query;
        idPedido = idPedido ? idPedido : '';

        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/compras/pedido-compras-detalhado.xsjs?id=${idPedido}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaPedidoDetalhado:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaPedidoDetalhado" });
        }
    }

    async getListaDetalhePedidoGrade(req, res) {
        let { idDetalhePedido } = req.query;
        idDetalhePedido = idDetalhePedido ? idDetalhePedido : '';

        try {

            const apiUrl = `${url}/api/compras/lista_detalhepedidogradeedit.xsjs?idDetPedido=${idDetalhePedido}&page=1`;
            const response = await axios.get(apiUrl)
            return res.json(response.data);
        } catch (error) {
            console.error("Unable to connect to the database:", error);
            return res.status(500).json({ error: "erro no ComprasControllers.getListaDetalhePedidoGrade" });
        }
    }

    async getListaPromocoes(req, res) {
        let { dataPesquisaInicio, dataPesquisaFim } = req.query;
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        try {
            const apiUrl = `${url}/api/compras/lista_promocoes.xsjs?pageSize=1000&dataPesquisaInicio=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaPromocoes:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaPromocoes" });
        }

    }

    async getListaEmpresaPromocoes(req, res) {
        let { idResumoPromocoes } = req.query;
        idResumoPromocoes = idResumoPromocoes ? idResumoPromocoes : '';
        try {
            const apiUrl = `${url}/api/compras/lista_empresapromocoes.xsjs?idResPromo=${idResumoPromocoes}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaEmpresaPromocoes:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaEmpresaPromocoes" });
        }
    }

    async getListaProdutoOrigemPromocoes(req, res) {
        let { idResumoPromocoes } = req.query;
        idResumoPromocoes = idResumoPromocoes ? idResumoPromocoes : '';
        try {
            const apiUrl = `${url}/api/compras/lista_produtosorigempromocoes.xsjs?idResPromo=${idResumoPromocoes}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaProdutoOrigemPromocoes:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaProdutoOrigemPromocoes" });
        }
    }

    async getListaProdutoDestinoPromocoes(req, res) {
        let { idResumoPromocoes } = req.query;
        idResumoPromocoes = idResumoPromocoes ? idResumoPromocoes : '';
        try {
            const apiUrl = `${url}/api/compras/lista_produtosdestinopromocoes.xsjs?idResPromo=${idResumoPromocoes}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaProdutoDestinoPromocoes:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaProdutoDestinoPromocoes" });
        }
    }


    async getListaPedidos(req, res) {
        // Aceita tanto os nomes "da API" quanto os nomes usados pelo legado (idFornPesquisa, idMarcaPesquisa, ...)
        const q = req.query;
        const idPedido = q.idPedido || q.idpedido || q.NuPedidoPesquisa || '';
        const dataPesquisaInicio = q.dataPesquisaInicio || '';
        const dataPesquisaFim = q.dataPesquisaFim || '';
        const idMarca = q.idMarca || q.idMarcaPesquisa || '';
        const idFornecedor = q.idFornecedor || q.idFornPesquisa || '';
        const idFabricante = q.idFabricante || q.idFabPesquisa || '';
        const idComprador = q.idComprador || q.idCompradorPesquisa || '';
        const stSituacaoSap = q.stSituacaoSap || q.stSituacaoSAP || '';
        const tpPedido = q.tpPedido || '';
        const stRelacao = q.stRelacao || '';
        const page = q.page || '';
        const pageSize = q.pageSize || '';

        try {
            // Parâmetros opcionais só entram na URL quando informados (como no legado)
            const opcionais = [
                pageSize && `pageSize=${pageSize}`,
                page && `page=${page}`,
                tpPedido && `tpPedido=${tpPedido}`,
                stRelacao && `stRelacao=${stRelacao}`,
                stRelacao && idPedido && `idPedido=${idPedido}`,
            ].filter(Boolean).join('&');

            const apiUrl = `${url}/api/compras/lista_pedidos.xsjs?dataPesquisaInicio=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}&idFornPesquisa=${idFornecedor}&idMarcaPesquisa=${idMarca}&idpedido=${idPedido}&idFabPesquisa=${idFabricante}&idCompradorPesquisa=${idComprador}&stSituacaoSAP=${stSituacaoSap}${opcionais ? `&${opcionais}` : ''}`;
            
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaPedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaPedidos" });
        }
    }

    async getListaDetalhePedidosGrade(req, res) {
        let { idPedido, idDetalhePedido, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;
        idPedido = idPedido ? idPedido : '';
        idDetalhePedido = idDetalhePedido ? idDetalhePedido : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/compras/lista_detalhepedidosgrade.xsjs?dataPesquisaInicio=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}&idpedido=${idPedido}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaDetalhePedidosGrade:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaDetalhePedidosGrade" });
        }
    }

    async getListaUltimoPedido(req, res) {
        let { idComprador, idPedido } = req.query;
        idComprador = idComprador ? idComprador : '';
        idPedido = idPedido ? idPedido : '';

        try {
            const apiUrl = `${url}/api/compras/ultimo_pedidos.xsjs?idcomprador=${idComprador}&idPedido=${idPedido}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaUltimoPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaUltimoPedido" });
        }
    }

    async getListaFornecedores(req, res) {
        let { idFornecedor, descFornecedor, descFornecedorOuCNPJ, CNPJFornecedor, page, pageSize } = req.query;
        idFornecedor = idFornecedor ? idFornecedor : '';
        descFornecedor = descFornecedor ? descFornecedor : '';
        CNPJFornecedor = CNPJFornecedor ? CNPJFornecedor : '';
        descFornecedorOuCNPJ = descFornecedorOuCNPJ ? descFornecedorOuCNPJ : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/compras/fornecedor.xsjs?id=${idFornecedor}&descFornecedor=${descFornecedor}&CNPJFornecedor=${CNPJFornecedor}&descFornOrCnpj=${descFornecedorOuCNPJ}&page=${page}&pageSize=${pageSize}`

            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaFornecedores:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaFornecedores" });
        }

    }

    async getListaFornecedorProduto(req, res) {
        let { idFornecedor, idProduto } = req.query;
        idFornecedor = idFornecedor ? idFornecedor : '';
        idProduto = idProduto ? idProduto : '';

        try {
            const apiUrl = `${url}/api/compras/fornecedor-produto.xsjs?idFornecedor=${idFornecedor}&idProduto=${idProduto}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaFornecedorProduto:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaFornecedorProduto" });
        }
    }

    async getListaProdutoPedido(req, res) {
        let { referenciaProduto, fornecedorPedido, page, pageSize } = req.query;
        referenciaProduto = referenciaProduto ? referenciaProduto : '';
        fornecedorPedido = fornecedorPedido ? fornecedorPedido : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/compras/produtospedido.xsjs?PesqProd=${referenciaProduto}&IdForn=${fornecedorPedido}&page=${page}&pageSize=${pageSize}`

            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaProdutoPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaProdutoPedido" });
        }
    }

    async getListaFabricantes(req, res) {
        let { idFabricante, page, pageSize } = req.query;
        idFabricante = idFabricante ? idFabricante : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {
            const apiUrl = `${url}/api/compras/fabricante.xsjs?idFab=${idFabricante}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaFabricantes:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaFabricantes" });
        }

    }

    async getListaCompradores(req, res) {
        let { } = req.query;

        try {
            const apiUrl = `${url}/api/compras/comprador.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaCompradores:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaCompradores" });
        }

    }
    async getListaFornecedorFabricante(req, res) {
        let { idFabricante, descricaoFornecedor, idFornecedor, cnpjFornecedor, page, pageSize } = req.query;
        idFabricante = idFabricante ? idFabricante : '';
        descricaoFornecedor = descricaoFornecedor ? descricaoFornecedor : '';
        idFornecedor = idFornecedor ? idFornecedor : '';
        cnpjFornecedor = cnpjFornecedor ? cnpjFornecedor : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/compras/fornecedor-fabricante.xsjs?idFab=${idFabricante}&descFornecedor=${descricaoFornecedor}&idFor=${idFornecedor}&CNPJFornecedor=${cnpjFornecedor}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)


            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaFornecedorFabricante:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaFornecedorFabricante" });
        }

    }
    async getListaFabricanteCadastro(req, res) {
        let { idFabricante, descricaoFabricante, idFornecedor, page, pageSize } = req.query;
        idFabricante = idFabricante ? idFabricante : '';
        descricaoFabricante = descricaoFabricante ? descricaoFabricante : '';
        idFornecedor = idFornecedor ? idFornecedor : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : ''

        try {
            const apiUrl = `${url}/api/compras/fabricante-fornecedor.xsjs?idFab=${idFabricante}&descFab=${descricaoFabricante}&idFor=${idFornecedor}&page=${page}&&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaFabricanteCadastro:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaFabricanteCadastro" });
        }

    }

    async getListaVinculoFornecedorFabricante(req, res) {
        let { idFabricanteFornecedor, idFornecedorPedido, idFabricantePedido } = req.query;
        idFabricanteFornecedor = idFabricanteFornecedor ? idFabricanteFornecedor : '';
        idFornecedorPedido = idFornecedorPedido ? idFornecedorPedido : '';
        idFabricantePedido = idFabricantePedido ? idFabricantePedido : '';

        try {
            const apiUrl = `${url}/api/compras/vincfabforn.xsjs?idvincfornfab=${idFabricanteFornecedor}&idfornpedido=${idFornecedorPedido}&idfabnpedido=${idFabricantePedido}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaVinculoFornecedorFabricante:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaVinculoFornecedorFabricante" });
        }

    }

    async getListaCondicoesPagamento(req, res) {
        let { idCondPagamento, descricaoPagamento } = req.query;
        idCondPagamento = idCondPagamento ? idCondPagamento : '';
        descricaoPagamento = descricaoPagamento ? descricaoPagamento : '';
        try {
            const apiUrl = `${url}/api/compras/condicaopagamento.xsjs?idCondPag=${idCondPagamento}&descCondPag=${descricaoPagamento}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaCondicoesPagamento:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaCondicoesPagamento" });
        }

    }

    async getListaTransportador(req, res) {
        let { idFornecedorFabricante } = req.query;
        idFornecedorFabricante = idFornecedorFabricante ? idFornecedorFabricante : '';

        try {
            const apiUrl = `${url}/api/compras/transportadora.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTransportador:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTransportador" });
        }

    }

    async getListaTransportadora(req, res) {
        let { idTransportador, descricaoTransportador, cnpjTransportador } = req.query;
        idTransportador = idTransportador ? idTransportador : '';
        descricaoTransportador = descricaoTransportador ? descricaoTransportador : '';
        cnpjTransportador = cnpjTransportador ? cnpjTransportador : '';
        try {
            const apiUrl = `${url}/api/compras/transportador.xsjs?idTransportador=${idTransportador}&descTransportador=${descricaoTransportador}&CNPJTransportador=${cnpjTransportador}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTransportadora:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTransportadora" });
        }

    }
    async getListaByIdTransportador(req, res) {
        let { idTransportador } = req.query;
        idTransportador = idTransportador ? idTransportador : '';

        try {
            const apiUrl = `${url}/api/compras/transportador.xsjs?idTransportador=${idTransportador}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaByIdTransportador:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaByIdTransportador" });
        }

    }

    async getListaEstruturaMercadoria(req, res) {
        let { idSubGrupoEstrutura, descricao } = req.query;
        idSubGrupoEstrutura = idSubGrupoEstrutura ? idSubGrupoEstrutura : '';
        descricao = descricao ? descricao : '';
        try {
            const apiUrl = `${url}/api/compras/subgrupoestrutura.xsjs?idSubGrupoExt=${idSubGrupoEstrutura}&descSubGrupoExt=${descricao}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaEstruturaMercadoria:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaEstruturaMercadoria" });
        }
    }

    async getListaImagemProduto(req, res) {
        let { numPage, numeroRefProduto, idFabricante, idSubEstrutura, idPedido, idNomeCodBarrasProd } = req.query;
        numPage = numPage ? numPage : '';
        numeroRefProduto = numeroRefProduto ? numeroRefProduto : '';
        idFabricante = idFabricante ? idFabricante : '';
        idSubEstrutura = idSubEstrutura ? idSubEstrutura : '';
        idPedido = idPedido ? idPedido : '';
        idNomeCodBarrasProd = idNomeCodBarrasProd ? idNomeCodBarrasProd : '';


        try {
            const apiUrl = `${url}/api/compras/imagemproduto.xsjs?NuRefImgProd=${numeroRefProduto}&IDFabImagem=${idFabricante}&IDSubEstImagem=${idSubEstrutura}&idPedido=${idPedido}&idNomeCodBarrasProd=${idNomeCodBarrasProd}`

            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaImagemProduto:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaImagemProduto" });
        }
    }

    async getListaProdutosImagens(req, res) {
        let { numeroRefProduto } = req.query;
        numeroRefProduto = numeroRefProduto ? numeroRefProduto : '';


        try {
            const apiUrl = `${url}/api/compras/produtos-imagens.xsjs?nuRefProd=${numeroRefProduto}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaProdutosImagens:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaProdutosImagens" });
        }
    }

    async getListaDetalheImagemProduto(req, res) {
        let { idImagem } = req.query;
        idImagem = idImagem ? idImagem : '';


        try {
            const apiUrl = `${url}/api/compras/lista_produtosimagem.xsjs?IDImagens=${idImagem}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaDetalheImagemProduto:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaDetalheImagemProduto" });
        }
    }

    async getListaTPDocumento(req, res) {
        let { } = req.query;

        try {
            const apiUrl = `${url}/api/compras/tipodocumento.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTPDocumento:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTPDocumento" });
        }
    }

    async getListaTPDocumento(req, res) {
        let { } = req.query;

        try {
            const apiUrl = `${url}/api/compras/tipodocumento.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTPDocumento:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTPDocumento" });
        }
    }

    async getListaGrupoEstrutura(req, res) {
        let { idGrupoEstrutura, descricaoGrupoEstrutura } = req.query;
        idGrupoEstrutura = idGrupoEstrutura ? idGrupoEstrutura : '';
        descricaoGrupoEstrutura = descricaoGrupoEstrutura ? descricaoGrupoEstrutura : '';
        try {
            const apiUrl = `${url}/api/compras/grupoextrutura.xsjs?idGrupoExt=${idGrupoEstrutura}&descGrupoExt=${descricaoGrupoEstrutura}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaGrupoEstrutura:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaGrupoEstrutura" });
        }
    }

    async getListaUnidadesMedidas(req, res) {
        let { idUnidadeMedida, descricao } = req.query;
        idUnidadeMedida = idUnidadeMedida ? idUnidadeMedida : '';
        descricao = descricao ? descricao : '';
        try {
            const apiUrl = `${url}/api/compras/unidadesdemedidas.xsjs?idUnidMed=${idUnidadeMedida}&descUnidMed=${descricao}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaUnidadesMedidas:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaUnidadesMedidas" });
        }
    }

    async getListaCores(req, res) {
        let { idCor, descricao, idGrupoCor, page, pageSize } = req.query;
        idCor = idCor ? idCor : '';
        descricao = descricao ? descricao : '';
        idGrupoCor = idGrupoCor ? idGrupoCor : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {
            const apiUrl = `${url}/api/compras/cores.xsjs?idCor=${idCor}&descCor=${descricao}&idGrupoCor=${idGrupoCor}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)


            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaCores:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaCores" });
        }
    }

    async getListaGrupoCores(req, res) {
        let { idCor, descricao } = req.query;
        idCor = idCor ? idCor : '';
        descricao = descricao ? descricao : '';
        try {
            const apiUrl = `${url}/api/compras/grupocores.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaGrupoCores:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaGrupoCores" });
        }
    }

    async getListaTamanhos(req, res) {
        let { } = req.query;

        try {
            const apiUrl = `${url}/api/compras/tamanho.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTamanhos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTamanhos" });
        }
    }

    async getListaEstilos(req, res) {
        let { idEstilo, idGrupoEstilo, descEstilo, page, pageSize } = req.query;
        idEstilo = idEstilo ? idEstilo : '';
        idGrupoEstilo = idGrupoEstilo ? idGrupoEstilo : '';
        descEstilo = descEstilo ? descEstilo : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/compras/estilos.xsjs?idEstilo=${idEstilo}&descEstilo=${descEstilo}&idGrupoEstilo=${idGrupoEstilo}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaEstilos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaEstilos" });
        }
    }

    async getListaTipoTecidos(req, res) {
        let { idTecido, descricao } = req.query;
        idTecido = idTecido ? idTecido : '';
        descricao = descricao ? descricao : '';
        try {
            const apiUrl = `${url}/api/compras/tipotecidos.xsjs?idTecido=${idTecido}&descTecido=${descricao}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTipoTecidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTipoTecidos" });
        }
    }

    async getListaCategoriaPedidos(req, res) {
        let { idCategoriaPedido, descricao } = req.query;
        idCategoriaPedido = idCategoriaPedido ? idCategoriaPedido : '';
        descricao = descricao ? descricao : '';
        try {
            const apiUrl = `${url}/api/compras/categoriapedidos.xsjs?idCatPed=${idCategoriaPedido}&descCatPed=${descricao}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaCategoriaPedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaCategoriaPedidos" });
        }
    }

    async getListaCategoriaPedido(req, res) {
        let { idCategoriaPedido, descricao, tipoCategoria } = req.query;
        idCategoriaPedido = idCategoriaPedido ? idCategoriaPedido : '';
        descricao = descricao ? descricao : '';
        tipoCategoria = tipoCategoria ? tipoCategoria : '';
        try {
            const apiUrl = `${url}/api/compras/categoriapedido.xsjs?idtipopedido=${idCategoriaPedido}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaCategoriaPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaCategoriaPedido" });
        }
    }

    async getListaTamanhosPedidos(req, res) {
        let { idTamanhoPedido, descricao } = req.query;
        idTamanhoPedido = idTamanhoPedido ? idTamanhoPedido : '';
        descricao = descricao ? descricao : '';
        try {
            const apiUrl = `${url}/api/compras/tamanhospedidos.xsjs?idTamPed=${idTamanhoPedido}&descTamPed=${descricao}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTamanhosPedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTamanhosPedidos" });
        }
    }

    async getListaTamanhosCategoriaPedidos(req, res) {
        let { idCategoriaPedido, descricao, idTamanhoPedido } = req.query;
        idCategoriaPedido = idCategoriaPedido ? idCategoriaPedido : '';
        descricao = descricao ? descricao : '';
        idTamanhoPedido = idTamanhoPedido ? idTamanhoPedido : '';
        try {
            const apiUrl = `${url}/api/compras/vinctamcat.xsjs?idCatPeid=${idCategoriaPedido}&descCatPed=${descricao}&idTamPed=${idTamanhoPedido}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTamanhosCategoriaPedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTamanhosCategoriaPedidos" });
        }
    }

    async getListaUnidadeMedida(req, res) {
        let { idUnidadeMedida, descricao } = req.query;
        idUnidadeMedida = idUnidadeMedida ? idUnidadeMedida : '';
        descricao = descricao ? descricao : '';
        try {
            const apiUrl = `${url}/api/compras/unidademedida.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaUnidadeMedida:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaUnidadeMedida" });
        }
    }

    async getListaTipoTecido(req, res) {
        let { idTecido, descricao } = req.query;
        idTecido = idTecido ? idTecido : '';
        descricao = descricao ? descricao : '';
        try {
            const apiUrl = `${url}/api/compras/tipo-tecido.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaTipoTecido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaTipoTecido" });
        }
    }

    async getListaLocalExposicao(req, res) {
        let { } = req.query;

        try {
            const apiUrl = `${url}/api/compras/localexposicao.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaLocalExposicao:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaLocalExposicao" });
        }
    }

    async getListaDistribuicaoHistorico(req, res) {
        let { idFornecedor, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;

        idFornecedor = idFornecedor ? idFornecedor : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {
            const apiUrl = `${url}/api/compras/distribuicao-compras-historico.xsjs?idfornecedorpedido=${idFornecedor}&datainicial=${dataPesquisaInicio}&datafinal=${dataPesquisaFim}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaDistribuicaoHistorico:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaDistribuicaoHistorico" });
        }
    }

    async getListaDetalheDistribuicao(req, res) {
        let { idPedido, idResumoPedido } = req.query;

        idPedido = idPedido ? idPedido : '';
        idResumoPedido = idResumoPedido ? idResumoPedido : '';
        try {
            const apiUrl = `${url}/api/compras/detalhe-distribuicao-compras.xsjs?id=${idPedido}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaDetalheDistribuicao:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaDetalheDistribuicao" });
        }
    }
    async getListaDistribuicaoSugestoesHistorico(req, res) {
        let { idPedido } = req.query;

        idPedido = idPedido ? idPedido : '';
        try {
            const apiUrl = `${url}/api/compras/distribuicao-compras-sugestoes-historico.xsjs?page=&id=${idPedido}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaDistribuicaoSugestoesHistorico:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaDistribuicaoSugestoesHistorico" });
        }
    }

    async getListaVinculoEstiloGrupo(req, res) {
        let { idVinculoEstilo } = req.query;

        idVinculoEstilo = idVinculoEstilo ? idVinculoEstilo : '';
        try {
            const apiUrl = `${url}/api/compras/vincestilogrupo.xsjs?idEstGrupo=${idVinculoEstilo}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro ComprasControllers.getListaVinculoEstiloGrupo:", error);
            return res.status(500).json({ error: "erro no ComprasControllers.getListaVinculoEstiloGrupo" });
        }
    }

    async getListaProdutosEntreFiliais(req, res) {
        let { idFilialOrigem, idFilialDestino, idProduto, descricaoProduto, codBarras, page, pageSize } = req.query;

        idFilialOrigem = idFilialOrigem ? idFilialOrigem : '';
        idFilialDestino = idFilialDestino ? idFilialDestino : '';
        idProduto = idProduto ? idProduto : '';
        descricaoProduto = descricaoProduto ? descricaoProduto : '';
        codBarras = codBarras ? codBarras : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/compras/lista-produtos-entre-filiais.xsjs?idFilialOrigem=${idFilialOrigem}&idFilialDestino=${idFilialDestino}&idProd=${idProduto}&descProd=${descricaoProduto}&codBarrasProd=${codBarras}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaProdutosEntreFiliais:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaProdutosEntreFiliais" });
        }
    }

    async getListaProdutosPorPedido(req, res) {
        let { idResumoPedido, idFilial, dataInicio, dataFim, idProduto, descricaoProduto, codBarras, page, pageSize } = req.query;
        idResumoPedido = idResumoPedido ? idResumoPedido : '';
        idFilial = idFilial ? idFilial : '';
        dataInicio = dataInicio ? dataInicio : '';
        dataFim = dataFim ? dataFim : '';
        idProduto = idProduto ? idProduto : '';
        descricaoProduto = descricaoProduto ? descricaoProduto : '';
        codBarras = codBarras ? codBarras : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/compras/lista-produtos-por-pedido-e-filial.xsjs?dtInicio=${dataInicio}&dtFim=${dataFim}&idFilial=${idFilial}&idResumoPedido=${idResumoPedido}&idProd=${idProduto}&descProd=${descricaoProduto}&codBarrasProd=${codBarras}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaProdutosPorPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaProdutosPorPedido" });
        }
    }
    async getListaFornecedorSap(req, res) {
        let { nomeFornecedor, cnpjFinal, cnpjFornecedorSemFormatar, page, pageSize } = req.query;
        nomeFornecedor = nomeFornecedor ? nomeFornecedor : '';
        cnpjFinal = cnpjFinal ? cnpjFinal : '';
        cnpjFornecedorSemFormatar = cnpjFornecedorSemFormatar ? cnpjFornecedorSemFormatar : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/service-layer/pedido-compra/por-codigo/consulta-fornecedor-sap.xsjs?descFornecedor=${nomeFornecedor}&cnpjfor=${cnpjFinal}&cnpjforsemformat=${cnpjFornecedorSemFormatar}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.getListaFornecedorSap:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.getListaFornecedorSap" });
        }
    }

    async putProdutoImagem(req, res) {
        try {
            const { error, value } = await atualizarImagemProdutoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateImagemProduto(
                value.IDIMAGEMPRODUTO,
                value.STATIVO
            )

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putProdutoImagem:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putProdutoImagem" });
        }
    }

    async putImagem(req, res) {
        try {
            const { error, value } = await atualizarImagemSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateImagem(
                value.STATIVO,
                value.IDIMAGEM
            )

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putImagem:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putImagem" });
        }
    }

    async putCadastroTransportador(req, res) {
        try {
            const { error, value } = await atualizarTransportadorSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateTransportador(
                value.IDTRANSPORTADORA,
                value.IDGRUPOEMPRESARIAL,
                value.IDSUBGRUPOEMPRESARIAL,
                value.NORAZAOSOCIAL,
                value.NOFANTASIA,
                value.NUCNPJ,
                value.NUINSCESTADUAL,
                value.NUINSCMUNICIPAL,
                value.NUIBGE,
                value.EENDERECO,
                value.ENUMERO,
                value.ECOMPLEMENTO,
                value.EBAIRRO,
                value.ECIDADE,
                value.SGUF,
                value.NUCEP,
                value.EEMAIL,
                value.NUTELEFONE1,
                value.NUTELEFONE2,
                value.NUTELEFONE3,
                value.NOREPRESENTANTE,
                value.DTCADASTRO,
                value.DTULTATUALIZACAO,
                value.STATIVO
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putCadastroTransportador:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putCadastroTransportador" });
        }
    }

    async putCondicaoPagamento(req, res) {

        try {
            const { error, value } = await atualizarCondicaoPagamentoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateCondicaoPagamento(
                value.IDCONDICAOPAGAMENTO,
                value.IDGRUPOEMPRESARIAL,
                value.DSCONDICAOPAG,
                value.STPARCELADO,
                value.NUPARCELAS,
                value.NUNDIA1PAG,
                value.NUNDIA2PAG,
                value.NUNDIA3PAG,
                value.NUNDIA4PAG,
                value.NUNDIA5PAG,
                value.NUNDIA6PAG,
                value.NUNDIA7PAG,
                value.NUNDIA8PAG,
                value.NUNDIA9PAG,
                value.NUNDIA10PAG,
                value.NUNDIA11PAG,
                value.NUNDIA12PAG,
                value.DTULTALTERACAO,
                value.QTDDIAS,
                value.DSTPDOCUMENTO,
                value.STATIVO,
                value.IDTPDOCUMENTO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Error no ComprasControllers.putCondicaoPagamento:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putSubGrupoEstrutura(req, res) {

        try {
            const { error, value } = await atualizarSubGrupoEstruturaSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateSubGrupoEstrutura(
                value.IDGRUPOESTRUTURAANTIGA,
                value.IDGRUPOESTRUTURA,
                value.DSSUBGRUPOESTRUTURA,
                value.DSSUBGRUPOESTRUTURAFIM,
                value.CODSUBGRUPOESTRUTURA,
                value.IDSUBGRUPOESTRUTURA,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putSubGrupoEstrutura:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putGrupoEstrutura(req, res) {
        try {
            const { error, value } = await atualizarGrupoEstruturaSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateGrupoEstrutura(
                value.IDGRUPOESTRUTURA,
                value.IDGRUPOEMPRESARIAL,
                value.DSGRUPOESTRUTURA,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasController.putGrupoEstrutura:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putUnidadeMedida(req, res) {
        try {
            const { error, value } = await atualizarUnidadeMedidaSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }
            const response = await comprasService.updateUnidadeMedida(
                value.IDUNIDADEMEDIDA,
                value.DSUNIDADE,
                value.DSSIGLA,
                value.DTCADASTRO,
                value.DTULTATUALIZACAO,
                value.STATIVO
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putUnidadeMedida:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putCores(req, res) {
        try {
            const { error, value } = await atualizarCoresSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateCores(
                value.IDGRUPOCOR,
                value.DSCOR,
                value.DSSIGLA,
                value.STATIVO,
                value.IDFUNCIONARIO,
                value.IDCOR
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putCores:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putEstilos(req, res) {
        try {
            const { error, value } = await atualizarEstilosSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateEstilos(
                value.IDVINCESTILOSESTRUTURA,
                value.IDGRUPOESTRUTURAANTIGA,
                value.IDESTILO,
                value.DSESTILO,
                value.IDGRUPOESTRUTURA,
                value.STATIVO
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putEstilos:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putTipoTecidos(req, res) {
        try {
            const { error, value } = await atualizarTipoTecidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateTipoTecidos(
                value.IDTPTECIDO,
                value.DSTIPOTECIDO,
                value.DSSIGLA,
                value.STATIVO,
                value.IDFUNCIONARIO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putTipoTecidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putTipoTecidos" });
        }
    }

    async putCategoriaPedidos(req, res) {
        try {
            const { error, value } = await atualizarCategoriaPedidosSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }
            const response = await comprasService.updateCategoriaPedidos(
                value.IDCATEGORIAPEDIDO,
                value.DSCATEGORIAPEDIDO,
                value.TIPOPEDIDO,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putCategoriaPedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putCategoriaPedidos" });
        }
    }

    async putFabricante(req, res) {
        try {
            const { error, value } = await atualizarFabricanteSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }
            const response = await comprasService.updateFabricante(
                value.IDFABRICANTE,
                value.DSFABRICANTE,
                value.DTULTATUALIZACAO,
                value.DTCADASTRO,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putFabricante:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putFabricante" });
        }
    }

    async putFabricanteFornecedor(req, res) {
        try {
            const { error, value } = await atualizarFabricanteFornecedorSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }
            const response = await comprasService.updateFabricanteFornecedor(
                value.IDFABRICANTEFORN,
                value.IDFABRICANTE,
                value.IDFORNECEDOR,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putFabricanteFornecedor:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putFabricanteFornecedor" });
        }
    }

    async updateVinculoTamanhoCategoria(req, res) {
        let { IDCATPEDIDOTAMANHO } = req.query;

        if (!IDCATPEDIDOTAMANHO) {
            return res.status(400).json({ error: "IDCATPEDIDOTAMANHO is required" });
        }

        try {
            const apiUrl = `${url}/api/compras/del_vinctamcat.xsjs?IDCATPEDIDOTAMANHO=${IDCATPEDIDOTAMANHO}`
            const response = await axios.put(apiUrl);
            return res.json(response.data);
        } catch (error) {
            console.error("error no ComprasControllers.updateVinculoTamanhoCategoria:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putFornecedorFabricante(req, res) {
        try {
            const { error, value } = await atualizarFornecedorSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }
            const response = await comprasService.updateFornecedorFabricante(
                value.IDFABRICANTEFORN,
                value.IDFABRICANTE,
                value.IDFORNECEDOR,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putFornecedorFabricante:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async postFornecedorFabricante(req, res) {
        try {
            const { error, value } = await criarFornecedorFabricanteSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createFornecedorFabricante(
                value.IDFABRICANTE,
                value.IDFORNECEDOR,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postFornecedorFabricante:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postFornecedorFabricante" });
        }
    }

    async putFornecedor(req, res) {
        try {
            const { error, value } = await atualizarFornecedorSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateFornecedor(
                value.IDFORNECEDOR,
                value.IDGRUPOEMPRESARIAL,
                value.IDSUBGRUPOEMPRESARIAL,
                value.MODPEDIDO,
                value.NORAZAOSOCIAL,
                value.NOFANTASIA,
                value.NUCNPJ,
                value.NUINSCESTADUAL,
                value.NUINSCMUNICIPAL,
                value.NUIBGE,
                value.EENDERECO,
                value.ENUMERO,
                value.ECOMPLEMENTO,
                value.EBAIRRO,
                value.ECIDADE,
                value.SGUF,
                value.NUCEP,
                value.EEMAIL,
                value.NUTELEFONE1,
                value.NUTELEFONE2,
                value.NUTELEFONE3,
                value.NOREPRESENTANTE,
                value.DTCADASTRO,
                value.DTULTATUALIZACAO,
                value.STATIVO,
                value.IDCONDPAGPADRAO,
                value.IDTRANSPORTADORAPADRAO,
                value.TPPEDIDOPADRAO,
                value.NOVENDEDORPADRAO,
                value.TPFRETEPADRAO,
                value.TPARQUIVOPADRAO,
                value.TPFISCALPADRAO,
                value.EMAILVENDEDORPADRAO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putFornecedor:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putExcluirVinculoFornecedorFabricante(req, res) {
        let { IDFABRICANTEFORNOCEDOR } = req.query;

        if (!IDFABRICANTEFORNOCEDOR) {
            return res.status(400).json({ error: "IDFABRICANTEFORNOCEDOR is required" });
        }

        try {

            const apiUrl = `${url}/api/compras/del_vincfabforn.xsjs?IDFABRICANTEFORN=${IDFABRICANTEFORNOCEDOR}`

            const response = await axios.put(apiUrl);
            return res.json(response.data);
        } catch (error) {
            console.error("error no ComprasControllers.putExcluirVinculoFornecedorFabricante:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putMigrarFornecedorSAP(req, res) {
        let { IDFORNECEDOR } = req.query;

        try {

            if (!IDFORNECEDOR) {
                return res.status(400).json({ error: "IDFORNECEDOR is required" });
            }

            const apiUrl = `${url}/api/service-layer/pedido-compra/por-codigo/fornecedor.xsjs?codFornecedor=${IDFORNECEDOR}`

            const response = await axios.put(apiUrl);
            return res.json(response.data);
        } catch (error) {
            console.error("error no ComprasControllers.putMigrarFornecedorSAP:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putAtualizarStatusPedido(req, res) {
        try {
            const { error, value } = await atualizarStatusPedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateStatusPedido(
                value.IDRESUMOPEDIDO,
                value.IDANDAMENTO,
                value.IDRESPCANCELAMENTO,
                value.DSMOTIVOCANCELAMENTO,
                value.DTCANCELAMENTO,
                value.STCANCELADO
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putAtualizarStatusPedido:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putAtualizarStatusProdutoPedido(req, res) {
        try {

            const { error, value } = await atualizarStatusProdutoPedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateStatusProdutoPedido(
                value.IDDETALHEPEDIDO,
                value.STCANCELADO,
                value.IDRESPCANCELAMENTO,
                value.TXTOBSCANCELAMENTO,
                value.IDRESUMOPEDIDO
            )


            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putAtualizarStatusProdutoPedido:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putReativarPedido(req, res) {

        try {
            const { error, value } = await reativarPedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            });

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateReativarPedido(
                value.IDRESUMOPEDIDO,
                value.IDRESPREATIVACAO,
                value.TXTMOTIVOREATIVACAO
            )

            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putReativarPedido:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putCancelarPedido(req, res) {
        try {

            const { error, value } = await cancelarPedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.updateCancelarPedido(
                value.IDRESUMOPEDIDO,
                value.IDANDAMENTO,
                value.IDRESPCANCELAMENTO,
                value.DSMOTIVOCANCELAMENTO,
                value.DTCANCELAMENTO,
                value.STCANCELADO
            )


            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putCancelarPedido:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putFinalizarPedido(req, res) {
        try {
            const { error, value } = await atualizarFinalizandoPedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateFinalizarPedido(
                value.IDGRUPOEMPRESARIAL,
                value.IDSUBGRUPOEMPRESARIAL,
                value.IDCOMPRADOR,
                value.IDCONDICAOPAGAMENTO,
                value.IDFORNECEDOR,
                value.IDTRANSPORTADORA,
                value.IDANDAMENTO,
                value.MODPEDIDO,
                value.NOVENDEDOR,
                value.EEMAILVENDEDOR,
                value.DTPEDIDO,
                value.DTPREVENTREGA,
                value.TPFRETE,
                value.DESCPERC01,
                value.DESCPERC02,
                value.DESCPERC03,
                value.PERCCOMISSAO,
                value.VRTOTALLIQUIDO,
                value.OBSPEDIDO,
                value.OBSPEDIDO2,
                value.DTFECHAMENTOPEDIDO,
                value.DTCADASTRO,
                value.TPARQUIVO,
                value.STDISTRIBUIDO,
                value.STAGRUPAPRODUTO,
                value.STCANCELADO,
                value.TPFISCAL,
                value.STRASCUNHO,
                value.IDRESUMOPEDIDO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putFinalizarPedido:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putPedido(req, res) {

        try {
            const { error, value } = await atualizarPedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }



            const response = await comprasService.updatePedido(
                value.IDRESUMOPEDIDO,
                value.IDGRUPOEMPRESARIAL,
                value.IDSUBGRUPOEMPRESARIAL,
                value.IDCOMPRADOR,
                value.IDCONDICAOPAGAMENTO,
                value.IDFORNECEDOR,
                value.IDTRANSPORTADORA,
                value.IDANDAMENTO,
                value.MODPEDIDO,
                value.NOVENDEDOR,
                value.EEMAILVENDEDOR,
                value.DTPEDIDO,
                value.DTPREVENTREGA,
                value.TPFRETE,
                value.DESCPERC01,
                value.DESCPERC02,
                value.DESCPERC03,
                value.PERCCOMISSAO,
                value.VRTOTALLIQUIDO,
                value.OBSPEDIDO,
                value.OBSPEDIDO2,
                value.DTFECHAMENTOPEDIDO,
                value.DTCADASTRO,
                value.TPARQUIVO,
                value.STDISTRIBUIDO,
                value.STAGRUPAPRODUTO,
                value.STCANCELADO,
                value.TPFISCAL,
                value.STRASCUNHO,
                value.STPEDIDOPORINTEMEDIARIO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putPedido:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putDistribuicaoComprasHistoricoADM(req, res) {

        try {

            const { error, value } = await atualizarDistribuicaoHistoricoADMSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateDistribuicaoHistoricoADM(
                value.IDPEDIDOCOMPRA,
                value.IDUSUARIO,
                value.FINALIZAR
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putDistribuicaoComprasHistoricoADM:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putDistribuicaoComprasHistorico(req, res) {

        try {

            const { error, value } = await atualizarDistribuicaoHistoricoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateDistribuicaoHistorico(
                value.IDDISTRIBUICAOCOMPRASHISTORICO,
                value.IDPEDIDOCOMPRA,
                value.IDEMPRESA,
                value.IDFILIAL,
                value.CODBARRAS,
                value.QTDSUGESTAOALTERACAOHISTORICO,
                value.IDUSUARIOALTERACAO,
                value.FINALIZAR
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("error no ComprasControllers.putDistribuicaoComprasHistorico:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async putListaPedidos(req, res) {
        let { IDRESUMOPEDIDO } = req.query;

        if (!IDRESUMOPEDIDO) {
            return res.status(400).json({ error: "IDRESUMOPEDIDO is required" });
        }

        try {
            const apiUrl = `${url}/api/compras/lista_pedidos.xsjs?idrespedido=${IDRESUMOPEDIDO}`

            const response = await axios.put(apiUrl, [{
                IDRESUMOPEDIDO,
            }]);


            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.putListaPedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putListaPedidos" });
        }
    }

    async putDetalhePedido(req, res) {
        try {
            const { error, value } = await atualizarDetalhePedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateDetalhePedido(
                value.idDetPedido,
                value.IDCOR,
                value.IDSUBGRUPOESTRUTURA,
                value.IDCATEGORIAPEDIDO,
                value.IDTIPOTECIDO,
                value.IDESTILO,
                value.IDFABRICANTE,
                value.IDLOCALEXPOSICAO,
                value.NUREF,
                value.DSPRODUTO,
                value.QTDTOTAL,
                value.NUCAIXA,
                value.UND,
                value.VRUNITBRUTO,
                value.DESC01,
                value.DESC02,
                value.DESC03,
                value.VRUNITLIQUIDO,
                value.VRVENDA,
                value.VRTOTAL,
                value.STECOMMERCE,
                value.STREDESOCIAL,
                value.VRCUSTOPRODATUAL,
                value.VRVENDAPRODATUAL,
                value.OBSPRODUTO,
                value.IDCATEGORIAS,
                value.STREPOSICAO,
                value.NUCODBARRAS,
                value.IDPRODUTO,
                value.IDRESPATUALIZACAO,
                value.GRADE,
                value.STPEDIDOPORINTEMEDIARIO,
                value.VRPERCIPI,
                value.VRIPI,
                value.VRPERCENCARGOS,
                value.VRENCARGOS
            );


            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putDetalhePedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putDetalhePedido" });
        }
    }

    async putListaPromocao(req, res) {
        try {
            const { error, value } = await atualizarPromocaoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateListaPromocao(
                value.DSPROMOCAOMARKETING,
                value.DTHORAINICIO,
                value.DTHORAFIM,
                value.TPAPLICADOA,
                value.APARTIRDEQTD,
                value.APARTIRDOVLR,
                value.TPFATORPROMO,
                value.FATORPROMOVLR,
                value.FATORPROMOPERC,
                value.TPAPARTIRDE,
                value.VLPRECOPRODUTO,
                value.STEMPRESAPROMO,
                value.STDETPROMOORIGEM,
                value.STDETPROMODESTINO
            );


            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putListaPromocao:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putListaPromocao" });
        }
    }

    async putAndamentoPedido(req, res) {
        try {
            const { error, value } = await atualizarAndamentoPedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.updateAndamentoPedido(
                value.IDRESUMOPEDIDO,
                value.IDANDAMENTO,
                value.TXTOBSDEVPEDIDO
            );


            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.putAndamentoPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.putAndamentoPedido" });
        }
    }

    async postSubGrupoEstrutura(req, res) {
        try {
            const { error, value } = await criarSubGrupoEstruturaSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createSubGrupoEstrutura(
                value.IDGRUPOESTRUTURA,
                value.DSSUBGRUPOESTRUTURA,
                value.DSSUBGRUPOESTRUTURAFIM,
                value.CODSUBGRUPOESTRUTURA,
                value.IDSUBGRUPOESTRUTURA,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postSubGrupoEstrutura:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postSubGrupoEstrutura" });
        }
    }

    async postGrupoEstrutura(req, res) {
        try {
            const { error, value } = await criarGrupoEstruturaSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createGrupoEstrutura(
                value.DSGRUPOESTRUTURA,
                value.IDGRUPOEMPRESARIAL,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postGrupoEstrutura:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postGrupoEstrutura" });
        }
    }

    async postCondicaoPagamento(req, res) {
        try {
            const { error, value } = await criarCondicaoPagamentoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const apiUrl = `${url}/api/compras/condicaopagamento.xsjs`
            const response = await comprasService.createCondicaoPagamento(
                value.IDGRUPOEMPRESARIAL,
                value.DSCONDICAOPAG,
                value.STPARCELADO,
                value.NUPARCELAS,
                value.NUNDIA1PAG,
                value.NUNDIA2PAG,
                value.NUNDIA3PAG,
                value.NUNDIA4PAG,
                value.NUNDIA5PAG,
                value.NUNDIA6PAG,
                value.NUNDIA7PAG,
                value.NUNDIA8PAG,
                value.NUNDIA9PAG,
                value.NUNDIA10PAG,
                value.NUNDIA11PAG,
                value.NUNDIA12PAG,
                value.IDTPDOCUMENTO,
                value.DTULTALTERACAO,
                value.STATIVO,
                value.QTDDIAS,

            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postCondicaoPagamento:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postCondicaoPagamento" });
        }
    }

    async postUnidadeMedida(req, res) {
        try {
            const { error, value } = await criarUnidadeMedidaSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createUnidadeMedida(
                value.DSUNIDADE,
                value.DSSIGLA,
                value.DTCADASTRO,
                value.DTULTATUALIZACAO,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postUnidadeMedida:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postUnidadeMedida" });
        }
    }

    async postCores(req, res) {
        try {
            const { error, value } = await criarCoresSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createCor(
                value.IDGRUPOCOR,
                value.DSCOR,
                value.STATIVO,
                value.IDFUNCIONARIO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postCores:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postCores" });
        }
    }

    async postEstilos(req, res) {
        try {
            const { error, value } = await criarEstiloSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createEstilo(
                value.IDGRUPOESTRUTURAANTIGA,
                value.IDVINCESTILOSESTRUTURA,
                value.IDESTILO,
                value.DSESTILO,
                value.IDGRUPOESTRUTURA,
                value.STATIVO,
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasController.postEstilos:", error);
            return res.status(500).json({ error: error.message });
        }
    }

    async createTipoTecidos(req, res) {
        let {
            DSTIPOTECIDO,
            STATIVO,
            IDFUNCIONARIO
        } = req.body;

        try {
            const apiUrl = `${url}/api/compras/tipotecidos.xsjs`
            const response = await axios.post(apiUrl, [{
                DSTIPOTECIDO,
                STATIVO,
                IDFUNCIONARIO
            }]);
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.createTipoTecidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.createTipoTecidos" });
        }
    }

    async postCategoriaPedidos(req, res) {

        try {
            const { error, value } = await criarCategoriaPedidosSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createCategoriaPedidos(
                value.IDCATEGORIAPEDIDO,
                value.DSCATEGORIAPEDIDO,
                value.TIPOPEDIDO,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postCategoriaPedidos:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postCategoriaPedidos" });
        }
    }

    async postVinculoCategoriaPedido(req, res) {
        try {
            const { error, value } = await criarVinculoTamanhoCategoriaSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.createVinculoCategoriaPedido(
                value.IDCATEGORIAPEDIDO,
                value.IDTAMANHO,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postVinculoCategoriaPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postVinculoCategoriaPedido" });
        }
    }

    async postCadastroTransportador(req, res) {

        try {
            const { error, value } = await criarTransportadorSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createCadastroTransportador(
                value.IDGRUPOEMPRESARIAL,
                value.IDSUBGRUPOEMPRESARIAL,
                value.NORAZAOSOCIAL,
                value.NOFANTASIA,
                value.NUCNPJ,
                value.NUINSCESTADUAL,
                value.NUINSCMUNICIPAL,
                value.NUIBGE,
                value.EENDERECO,
                value.ENUMERO,
                value.ECOMPLEMENTO,
                value.EBAIRRO,
                value.ECIDADE,
                value.SGUF,
                value.NUCEP,
                value.EEMAIL,
                value.NUTELEFONE1,
                value.NUTELEFONE2,
                value.NUTELEFONE3,
                value.NOREPRESENTANTE,
                value.DTCADASTRO,
                value.DTULTATUALIZACAO,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postCadastroTransportador:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postCadastroTransportador" });
        }
    }

    async postFabricante(req, res) {
        let {
            IDFABRICANTE,
            DSFABRICANTE,
            DTCADASTRO,
            DTULTATUALIZACAO,
            STATIVO,
        } = req.body;

        if (!DSFABRICANTE) {
            return res.status(400).json({ error: "O campo 'DSFABRICANTE' é obrigatório e não pode estar vazio." });
        }

        try {
            const { error, value } = await criarFabricanteSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.createFabricante(
                value.DSFABRICANTE,
                value.DTCADASTRO,
                value.DTULTATUALIZACAO,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postFabricante:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postFabricante" });
        }
    }

    async postMigrarFabricanteSap(req, res) {
        let {
            codFabricante
        } = req.query;

        try {
            const apiUrl = `${url}/api/service-layer/pedido-compra/por-codigo/fabricante.xsjs?codFabricante=${codFabricante}`
            const response = await axios.post(apiUrl, {
                codFabricante,
            });
            console.log(response.data, 'response.data');
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.postMigrarFabricanteSap:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postMigrarFabricanteSap" });
        }
    }

    async postFabricanteFornecedor(req, res) {
        try {

            const { error, value } = await criarFabricanteFornecedorSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.createFabricanteFornecedor(
                value.IDFABRICANTE,
                value.IDFORNECEDOR,
                value.STATIVO
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postFabricanteFornecedor:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postFabricanteFornecedor" });
        }
    }

    async postFornecedor(req, res) {
        try {

            const { error, value } = await criarFornecedorSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createFornecedor(
                value.IDGRUPOEMPRESARIAL,
                value.IDSUBGRUPOEMPRESARIAL,
                value.MODPEDIDO,
                value.NORAZAOSOCIAL,
                value.NOFANTASIA,
                value.NUCNPJ,
                value.NUINSCESTADUAL,
                value.NUINSCMUNICIPAL,
                value.NUIBGE,
                value.EENDERECO,
                value.ENUMERO,
                value.ECOMPLEMENTO,
                value.EBAIRRO,
                value.ECIDADE,
                value.SGUF,
                value.NUCEP,
                value.EEMAIL,
                value.NUTELEFONE1,
                value.NUTELEFONE2,
                value.NUTELEFONE3,
                value.NOREPRESENTANTE,
                value.DTCADASTRO,
                value.DTULTATUALIZACAO,
                value.STATIVO,
                value.IDCONDPAGPADRAO,
                value.IDTRANSPORTADORAPADRAO,
                value.TPPEDIDOPADRAO,
                value.NOVENDEDORPADRAO,
                value.TPFRETEPADRAO,
                value.TPARQUIVOPADRAO,
                value.TPFISCALPADRAO,
                value.EMAILVENDEDORPADRAO,
            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postFornecedor:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postFornecedor" });
        }
    }

    async postImagemProduto(req, res) {

        try {
            const { error, value } = await criarImagemProdutoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }

            const response = await comprasService.createImagemProduto(
                value.IDRESUMOPEDIDO,
                value.NUREF,
                value.IMAGEM,
                value.STATIVO,
                value.IDPRODIMAGEM

            );
            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postImagemProduto:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postImagemProduto" });
        }
    }


    async postFinalizarPedido(req, res) {
        let {
            IDRESUMOPEDIDO,
            IDGRUPOEMPRESARIAL,
            IDSUBGRUPOEMPRESARIAL,
            IDCOMPRADOR,
            IDCONDICAOPAGAMENTO,
            IDFORNECEDOR,
            IDTRANSPORTADORA,
            IDANDAMENTO,
            MODPEDIDO,
            NOVENDEDOR,
            EEMAILVENDEDOR,
            DTPEDIDO,
            DTPREVENTREGA,
            TPFRETE,
            DESCPERC01,
            DESCPERC02,
            DESCPERC03,
            PERCCOMISSAO,
            VRTOTALLIQUIDO,
            OBSPEDIDO,
            OBSPEDIDO2,
            DTFECHAMENTOPEDIDO,
            DTCADASTRO,
            TPARQUIVO,
            STDISTRIBUIDO,
            STAGRUPAPRODUTO,
            STCANCELADO,
            TPFISCAL,
            STRASCUNHO,
        } = req.body;

        try {
            const apiUrl = `${url}/api/compras/finalizar-pedido.xsjs`

            const response = await axios.post(apiUrl, {
                IDRESUMOPEDIDO,
                IDGRUPOEMPRESARIAL,
                IDSUBGRUPOEMPRESARIAL,
                IDCOMPRADOR,
                IDCONDICAOPAGAMENTO,
                IDFORNECEDOR,
                IDTRANSPORTADORA,
                IDANDAMENTO,
                MODPEDIDO,
                NOVENDEDOR,
                EEMAILVENDEDOR,
                DTPEDIDO,
                DTPREVENTREGA,
                TPFRETE,
                DESCPERC01,
                DESCPERC02,
                DESCPERC03,
                PERCCOMISSAO,
                VRTOTALLIQUIDO,
                OBSPEDIDO,
                OBSPEDIDO2,
                DTFECHAMENTOPEDIDO,
                DTCADASTRO,
                TPARQUIVO,
                STDISTRIBUIDO,
                STAGRUPAPRODUTO,
                STCANCELADO,
                TPFISCAL,
                STRASCUNHO,
            });
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.postFinalizarPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postFinalizarPedido" });
        }
    }

    async postPedido(req, res) {
        let {
            IDRESUMOPEDIDO,
            IDGRUPOEMPRESARIAL,
            IDSUBGRUPOEMPRESARIAL,
            IDCOMPRADOR,
            IDCONDICAOPAGAMENTO,
            IDFORNECEDOR,
            IDTRANSPORTADORA,
            IDANDAMENTO,
            MODPEDIDO,
            NOVENDEDOR,
            EEMAILVENDEDOR,
            DTPEDIDO,
            DTPREVENTREGA,
            TPFRETE,
            DESCPERC01,
            DESCPERC02,
            DESCPERC03,
            PERCCOMISSAO,
            VRTOTALLIQUIDO,
            OBSPEDIDO,
            OBSPEDIDO2,
            DTFECHAMENTOPEDIDO,
            DTCADASTRO,
            TPARQUIVO,
            STDISTRIBUIDO,
            STAGRUPAPRODUTO,
            STCANCELADO,
            TPFISCAL,
            STRASCUNHO,
            STPEDIDOPORINTEMEDIARIO,
        } = req.body;

        try {
            const apiUrl = `${url}/api/compras/lista_pedidos.xsjs`

            const response = await axios.post(apiUrl, [{
                IDRESUMOPEDIDO,
                IDGRUPOEMPRESARIAL,
                IDSUBGRUPOEMPRESARIAL,
                IDCOMPRADOR,
                IDCONDICAOPAGAMENTO,
                IDFORNECEDOR,
                IDTRANSPORTADORA,
                IDANDAMENTO,
                MODPEDIDO,
                NOVENDEDOR,
                EEMAILVENDEDOR,
                DTPEDIDO,
                DTPREVENTREGA,
                TPFRETE,
                DESCPERC01,
                DESCPERC02,
                DESCPERC03,
                PERCCOMISSAO,
                VRTOTALLIQUIDO,
                OBSPEDIDO,
                OBSPEDIDO2,
                DTFECHAMENTOPEDIDO,
                DTCADASTRO,
                TPARQUIVO,
                STDISTRIBUIDO,
                STAGRUPAPRODUTO,
                STCANCELADO,
                TPFISCAL,
                STRASCUNHO,
                STPEDIDOPORINTEMEDIARIO,
            }]);


            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.postPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postPedido" });
        }
    }

    async postDetalhePedido(req, res) {
        try {
            const { error, value } = await criarDetalhePedidoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.createDetalhePedido(
                value.IDRESUMOPEDIDO,
                value.IDCOR,
                value.IDSUBGRUPOESTRUTURA,
                value.IDCATEGORIAPEDIDO,
                value.IDTIPOTECIDO,
                value.IDESTILO,
                value.IDFABRICANTE,
                value.IDLOCALEXPOSICAO,
                value.NUREF,
                value.DSPRODUTO,
                value.QTDTOTAL,
                value.NUCAIXA,
                value.UND,
                value.VRUNITBRUTO,
                value.DESC01,
                value.DESC02,
                value.DESC03,
                value.VRUNITLIQUIDO,
                value.VRVENDA,
                value.VRTOTAL,
                value.STRECEBIDO,
                value.STECOMMERCE,
                value.STREDESOCIAL,
                value.STCANCELADO,
                value.VRCUSTOPRODATUAL,
                value.VRVENDAPRODATUAL,
                value.OBSPRODUTO,
                value.STTRANSFORMADO,
                value.IDCATEGORIAS,
                value.STREPOSICAO,
                value.NUCODBARRAS,
                value.IDPRODUTO,
                value.IDRESPCADASTRO,
                value.GRADE,
                value.STPEDIDOPORINTEMEDIARIO,
                value.VRPERCIPI,
                value.VRIPI,
                value.VRPERCENCARGOS,
                value.VRENCARGOS
            );


            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postDetalhePedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postDetalhePedido" });
        }
    }

    async postClonarPedido(req, res) {
        let {
            IDRESUMOPEDIDOCLONAR,
            IDRESPCADASTRO
        } = req.body;

        try {

            if (!IDRESUMOPEDIDOCLONAR) {
                return res.status(400).json({ error: "O campo 'IDRESUMOPEDIDOCLONAR' é obrigatório e não pode estar vazio." });
            }

            const apiUrl = `${url}/api/compras/clonar_pedidos.xsjs`

            const response = await axios.post(apiUrl, [{
                IDRESUMOPEDIDOCLONAR,
                IDRESPCADASTRO
            }]);


            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ComprasControllers.postClonarPedido:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postClonarPedido" });
        }
    }

    async postListaPromocao(req, res) {
        try {
            const { error, value } = await criarPromocaoSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true,
            })

            if (error) {
                return res.status(400).json({
                    message: 'Dados inválidos',
                    errors: error.details.map(detail => ({
                        field: detail.path.join('.'),
                        message: detail.message
                    }))
                });
            }


            const response = await comprasService.createListaPromocao(
                value.DSPROMOCAOMARKETING,
                value.DTHORAINICIO,
                value.DTHORAFIM,
                value.TPAPLICADOA,
                value.APARTIRDEQTD,
                value.APARTIRDOVLR,
                value.TPFATORPROMO,
                value.FATORPROMOVLR,
                value.FATORPROMOPERC,
                value.TPAPARTIRDE,
                value.VLPRECOPRODUTO,
                value.STEMPRESAPROMO,
                value.STDETPROMOORIGEM,
                value.STDETPROMODESTINO
            );


            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ComprasControllers.postListaPromocao:", error);
            return res.status(500).json({ error: "Erro ComprasControllers.postListaPromocao" });
        }
    }
}

export default new ComprasControllers();


// 2580 linhas antes da refatoração