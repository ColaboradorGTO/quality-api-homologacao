import axios from "axios";
import 'dotenv/config';
const url = process.env.API_URL;

import schemaCriarAlteracaoPrecoProduto from "../schema/criarAlteracaoPrecoProduto.js";
import schemaAtualizarProdutoAvulso from "../schema/atualizarProdutoAvulso.js";
import schemaCriarProdutoAvulso from "../schema/criarProdutoAvulso.js";

import { ProdutosClient } from "../client/index.js.js";
import { ProdutosServices } from "../service/index.js";
const produtosClient = new ProdutosClient(url);
const produtosServices = new ProdutosServices(produtosClient);
 
class ProdutoControllers {

    async getListaPedidos(req, res) {
        let { dataPesquisaInicio, dataPesquisaFim, idFornPesquisa, idMarcaPesquisa, NuPedidoPesquisa, idFabPesquisa, idCompradorPesq, STSituacoPedidoPesq, page, pageSize } = req.query;

        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        idFornPesquisa = idFornPesquisa ? idFornPesquisa : '';
        idMarcaPesquisa = idMarcaPesquisa ? idMarcaPesquisa : '';
        NuPedidoPesquisa = NuPedidoPesquisa ? NuPedidoPesquisa : '';
        idFabPesquisa = idFabPesquisa ? idFabPesquisa : '';
        idCompradorPesq = idCompradorPesq ? idCompradorPesq : '';
        STSituacoPedidoPesq = STSituacoPedidoPesq ? STSituacoPedidoPesq : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {

            const apiUrl = `${url}/api/compras/lista_pedidos.xsjs?&page=${page}&pageSize=${pageSize}&dataPesquisaInicio=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}&idFornPesquisa=${idFornPesquisa}&idMarcaPesquisa=${idMarcaPesquisa}&idpedido=${NuPedidoPesquisa}&idFabPesquisa=${idFabPesquisa}&idCompradorPesquisa=${idCompradorPesq}&stSituacaoSAP=${STSituacoPedidoPesq}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaPedidos:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaPedidos" });

        }

    }

    async getListaParceiroNegocio(req, res) {
        let { page, pageSize } = req.query;

        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/produto-sap/parceiro-negocio.xsjs`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaParceiroNegocio:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaParceiroNegocio" });
        }
    }

    async getListaProdutosLojaQuality(req, res) {
        let { descricaoProduto, idEmpresa, idListaLoja, codBarrasOuNome, page, pageSize } = req.query;


        descricaoProduto = descricaoProduto ? descricaoProduto : '';
        idEmpresa = idEmpresa ? idEmpresa : '';
        idListaLoja = idListaLoja ? idListaLoja : '';
        codBarrasOuNome = codBarrasOuNome ? codBarrasOuNome : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {

            const apiUrl = `${url}/api/produto-sap/produto-quality.xsjs?codeBarsOuNome=${codBarrasOuNome}&IdEmpresaLoja=${idEmpresa}&IdListaLoja=${idListaLoja}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaProdutosLojaQuality:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaProdutosLojaQuality" });
        }
    }

    async getListaProdutosPrecoInformatica(req, res) {
        let { idEmpresa, dsProduto, page, pageSize } = req.query;


        dsProduto = dsProduto ? dsProduto : '';
        idEmpresa = idEmpresa ? idEmpresa : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {
            const apiUrl = `${url}/api/informatica/produto-preco.xsjs?idEmpresa=${idEmpresa}&dsProduto=${dsProduto}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaProdutosPrecoInformatica:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaProdutosPrecoInformatica" });
        }
    }

    async getListaProdutosInformaticaQuality(req, res) {
        let {

            descricaoProduto,
            idEmpresa,
            idListaEmpresa,
        } = req.query;


        descricaoProduto = descricaoProduto ? descricaoProduto : '';
        idEmpresa = idEmpresa ? idEmpresa : '';
        idListaEmpresa = idListaEmpresa ? idListaEmpresa : '';

        try {
            const apiUrl = `${url}/api/produto-sap/produto-quality.xsjs?codeBarsOuNome=${descricaoProduto}&IdEmpresaLoja=${idEmpresa}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaProdutosInformaticaQuality:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaProdutosInformaticaQuality" });
        }
    }

    async getListaProdutosLojaSap(req, res) {
        let { descricaoProduto, idEmpresaLogin, idListaLoja, page, pageSize } = req.query;


        descricaoProduto = descricaoProduto ? descricaoProduto : '';
        idEmpresaLogin = idEmpresaLogin ? idEmpresaLogin : '';
        idListaLoja = idListaLoja ? idListaLoja : '';
        pageSize = pageSize ? pageSize : '';
        page = page ? page : '';

        try {

            const apiUrl = `${url}/api/produto-sap/produto-sap.xsjs?page=${page}&pageSize=${pageSize}&codeBarsOuNome=${descricaoProduto}&IdEmpresaLoja=${idEmpresaLogin}&IdListaLoja=${idListaLoja}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaProdutosLojaSap:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaProdutosLojaSap" });
        }
    }

    async getListaProdutos(req, res) {
        let { idEmpresa, idProduto, dsProduto, codBarras, page, pageSize } = req.query;
        idEmpresa = idEmpresa ? idEmpresa : '';
        idProduto = idProduto ? idProduto : '';
        dsProduto = dsProduto ? dsProduto : '';
        codBarras = codBarras ? codBarras : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/produto.xsjs?idEmpresa=${idEmpresa}&byId=${idProduto}&dsProduto=${dsProduto}&codeBars=${codBarras}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers getListaProdutos:", error);
            return res.status(500).json({ error: "Erro no servidor ao buscar produtos." });
        }
    }

    async getListaGrade(req, res) {
        let { idGrupo } = req.query;
        idGrupo = idGrupo ? idGrupo : '';

        try {
            const apiUrl = `${url}/api/produto-sap/grade.xsjs?idgrupograde=${idGrupo}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaGrade:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaGrade" });
        }
    }

    async getListaGrupoProdutoSap(req, res) {
        let { idEmpresa } = req.query;

        try {
            const apiUrl = `${url}/api/produto-sap/grupo.xsjs`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("ProdutoControllers.getListaGrupoProdutoSap:", error.code || '', error.message);
            return res.status(500).json({
                message: 'Erro interno ao buscar FinanceiroVendasControllers.getListaGrupoProdutoSap.',
            });
        }
    }

    async ListaProdutosEtiqueta(req, res) {
        let { idEmpresa } = req.query;

        try {

            const apiUrl = `${url}/api/produtos/listas-de-precos-SAP.xsjs?page=1`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("ProdutoControllers.ListaProdutosEtiqueta:", error.code || '', error.message);
            return res.status(500).json({
                message: 'Erro interno ao buscar FinanceiroVendasControllers.ListaProdutosEtiqueta.',
            });
        }
    }

    async getListaResponsavelAlteracaoPreco(req, res) {
        let { idEmpresa } = req.query;

        try {

            const apiUrl = `${url}/api/produtos/responsaveis-alteracoes-de-precos.xsjs`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaResponsavelAlteracaoPreco:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaResponsavelAlteracaoPreco" });
        }
    }

    async getListaAlteracaoPrecoResumo(req, res) {
        let { idResumoAlteracao, dataPesquisaInicio, dataPesquisaFim, id, idLista, idLoja, idUsuario, idProduto, descProduto, codBarras, page, pageSize } = req.query;
        idResumoAlteracao = idResumoAlteracao ? idResumoAlteracao : '';
        idLoja = idLoja ? idLoja : '';
        idLista = idLista ? idLista : '';
        idUsuario = idUsuario ? idUsuario : '';
        idProduto = idProduto ? idProduto : '';
        codBarras = codBarras ? codBarras : '';
        descProduto = descProduto ? descProduto : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {

            const apiUrl = `${url}/api/produtos/alteracoes-de-precos-resumo.xsjs?dtInicio=${dataPesquisaInicio}&dtFim=${dataPesquisaFim}&id=${idResumoAlteracao}&idLista=${idLista}&idLoja=${idLoja}&idUser=${idUsuario}&idProd=${idProduto}&descProd=${descProduto}&codeBars=${codBarras}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaAlteracaoPrecoResumo:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaAlteracaoPrecoResumo" });
        }
    }

    async getListaAlteracaoPrecoDetalhe(req, res) {
        let { idAlteracaoPreco, page, pageSize } = req.query;

        idAlteracaoPreco = idAlteracaoPreco ? idAlteracaoPreco : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {

            const apiUrl = `${url}/api/produtos/alteracoes-de-precos-detalhes.xsjs?idAlteracao=${idAlteracaoPreco}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaAlteracaoPrecoDetalhe:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaAlteracaoPrecoDetalhe" });
        }
    }

    async ListaProdutosEtiquetagem(req, res) {
        let { idLista, idProduto, descricao, codBarras, page, pageSize } = req.query;

        idLista = idLista ? idLista : '';
        idProduto = idProduto ? idProduto : '';
        descricao = descricao ? descricao : '';
        codBarras = codBarras ? codBarras : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/produtos/lista-produtos-etiqueta-SAP.xsjs?idLista=${idLista}&id=${idProduto}&descProd=${descricao}&codeBars=${codBarras}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("ProdutoControllers.ListaProdutosEtiquetagem:", error.code || '', error.message);
            return res.status(500).json({
                message: 'Erro interno ao buscar ProdutoControllers.ListaProdutosEtiquetagem.',
            });
        }
    }

    async getProdutosEstruturaMercadologica(req, res) {
        let { dsGrupoEstrutura, page, pageSize } = req.query;

        dsGrupoEstrutura = dsGrupoEstrutura ? dsGrupoEstrutura : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/produtos/grupo-estrutura-mercadologica.xsjs?dsGrupoEstrutura=${dsGrupoEstrutura}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ProdutoControllers.getProdutosEstruturaMercadologica:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getProdutosEstruturaMercadologica" });
        }
    }

    async getProdutosSubGrupoEstruturaMercadologica(req, res) {
        let { idSubGrupo, page, pageSize } = req.query;

        idSubGrupo = idSubGrupo ? idSubGrupo : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/produtos/subgrupo-estrutura-mercadologica.xsjs?idsGrpEstruturas=${idSubGrupo}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ProdutoControllers.getProdutosSubGrupoEstruturaMercadologica:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getProdutosSubGrupoEstruturaMercadologica" });
        }
    }

    async getListaProdutosCadastradosAvulso(req, res) {
        let { idProduto, nomeProduto, codBarras, dataPesquisaInicio, dataPesquisaFim, stAtivo, nomeCodBarras, page, pageSize } = req.query;

        idProduto = idProduto ? idProduto : '';
        nomeProduto = nomeProduto ? nomeProduto : '';
        codBarras = codBarras ? codBarras : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        stAtivo = stAtivo ? stAtivo : '';
        nomeCodBarras = nomeCodBarras ? nomeCodBarras : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/produtos/produto.xsjs?id=${idProduto}&nome=${nomeProduto}&codBarras=${codBarras}&dtInicio=${dataPesquisaInicio}&dtFim=${dataPesquisaFim}&stAtivo=${stAtivo}&NomeOuCodBarras=${nomeCodBarras}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaProdutosCadastradosAvulso:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaProdutosCadastradosAvulso" });
        }
    }

    async getListaProdutosParaAlterar(req, res) {
        let {
            dataPesquisaInicio,
            dataPesquisaFim,
            idProduto,
            idEmpresa,
            idGrupoEmpresarial,
            codBarras,
            descricaoProduto,
            idGrupoEstrutura,
            idSubGrupo,
            precoInicial,
            precoFinal,
            page,
            pageSize
        } = req.query;

        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        idProduto = idProduto ? idProduto : '';
        idEmpresa = idEmpresa ? idEmpresa : '';
        idGrupoEmpresarial = idGrupoEmpresarial ? idGrupoEmpresarial : '';
        codBarras = codBarras ? codBarras : '';
        descricaoProduto = descricaoProduto ? descricaoProduto : '';
        idGrupoEstrutura = idGrupoEstrutura ? idGrupoEstrutura : '';
        idSubGrupo = idSubGrupo ? idSubGrupo : '';
        precoInicial = precoInicial ? precoInicial : '';
        precoFinal = precoFinal ? precoFinal : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/produtos/busca-produtos-para-alterar.xsjs?dtCadProdInicio=${dataPesquisaInicio}&dtCadProdFim=${dataPesquisaFim}&id=${idProduto}&idEmpresa=${idEmpresa}&idGrupoEmpresarial=${idGrupoEmpresarial}&codeBars=${codBarras}&descProd=${descricaoProduto}&idGrpEstrutura=${idGrupoEstrutura}&idsSubgrpEstrutura=${idSubGrupo}&precoInicial=${precoInicial}&precoFinal=${precoFinal}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaProdutosParaAlterar:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaProdutosParaAlterar" });
        }
    }

    async getListaDetalhePromocaoPrecoClube(req, res) {
        let {
            idPromocao,
            dataInicio,
            dataFim,
            status,
            page,
            pageSize
        } = req.query;

        idPromocao = idPromocao ? idPromocao : '';
        dataInicio = dataInicio ? dataInicio : '';
        dataFim = dataFim ? dataFim : '';
        status = status ? status : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/produtos/detalhe-promocao-produto-clube.xsjs?idPromocao=${idPromocao}&dataInicio=${dataInicio}&dataFim=${dataFim}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ProdutoControllers.getListaDetalhePromocaoPrecoClube:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.getListaDetalhePromocaoPrecoClube" });
        }
    }

    async putAlteracoesPrecoProduto(req, res) {

        try {
            let { IDRESUMOALTERACAOPRECO, STAGENDAMENTOIMEDIATO, STAGENDAMENTOPERSONALIZADO, DTAGENDAMENTOPERSONALIZADO, STATIVO } = req.body;

            if (!IDRESUMOALTERACAOPRECO) {
                return res.status(400).json({ error: "Todos os parâmetros IDRESUMOALTERACAOPRECO são obrigatórios." });
            }

            const response = await axios.post(`${url}/api/produtos/alteracoes-de-precos-resumo.xsjs`, {
                IDRESUMOALTERACAOPRECO,
                STAGENDAMENTOIMEDIATO,
                STAGENDAMENTOPERSONALIZADO,
                DTAGENDAMENTOPERSONALIZADO,
                STATIVO
            },)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ProdutoControllers.putAlteracoesPrecoProduto:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.putAlteracoesPrecoProduto" });
        }
    }

    async putProdutoAvulso(req, res) {

        try {
            const { error, value } = schemaAtualizarProdutoAvulso.validate(req.body, {

                abortEarly: false,
                stripUnknown: true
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

            const response = await produtosServices.updateProdutoAvulso(
                value.IDPRODUTO,
                value.DSNOME,
                value.IDGRUPOEMPRESARIAL,
                value.NUNCM,
                value.IDUND,
                value.UND,
                value.PRECOCUSTO,
                value.PRECOVENDA,
                value.IDSUBGRUPO,
                value.IDFABRICANTE,
                value.IDFORNECEDOR,
                value.NUREFERENCIA,
                value.IDCOR,
                value.IDTAMANHO,
                value.IDCATEGORIAPEDIDO,
                value.IDTIPOTECIDO,
                value.IDESTILO,
                value.IDLOCALEXPOSICAO,
                value.IDCATEGORIAS,
                value.IDTIPOPRODUTOFISCAL,
                value.IDFONTEPRODUTOFISCAL,
                value.STECOMMERCE,
                value.STREDESOCIAL
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ProdutoControllers.putProdutoAvulso:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.putProdutoAvulso" });
        }
    }

    async postProdutoAvulso(req, res) {

        try {
            const { error, value } = schemaCriarProdutoAvulso.validate(req.body, {

                abortEarly: false,
                stripUnknown: true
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

            const response = await produtosServices.createProdutoAvulso(
                value.DSNOME,
                value.IDGRUPOEMPRESARIAL,
                value.NUNCM,
                value.IDUND,
                value.UND,
                value.PRECOCUSTO,
                value.PRECOVENDA,
                value.IDSUBGRUPO,
                value.IDFABRICANTE,
                value.IDFORNECEDOR,
                value.NUREFERENCIA,
                value.IDCOR,
                value.IDTAMANHO,
                value.IDCATEGORIAPEDIDO,
                value.IDTIPOTECIDO,
                value.IDESTILO,
                value.IDLOCALEXPOSICAO,
                value.IDCATEGORIAS,
                value.IDTIPOPRODUTOFISCAL,
                value.IDFONTEPRODUTOFISCAL,
                value.STECOMMERCE,
                value.STREDESOCIAL
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ProdutoControllers.postProdutoAvulso:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.postProdutoAvulso" });
        }
    }

    async postAlteracoesPrecoProduto(req, res) {

        try {
            const { error, value } = schemaCriarAlteracaoPrecoProduto.validate(req.body, {

                abortEarly: false,
                stripUnknown: true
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

            const response = await produtosServices.createAlteracoesPrecoProduto(
                value.IDPRODUTO,
                value.IDEMPRESA,
                value.IDLISTAPRECO,
                value.PRECOVENDAANTIGO,
                value.PRECOVENDANOVO,
                value.IDUSER,
                value.STAGENDAMENTOPADRAO,
                value.STAGENDAMENTOIMEDIATO,
                value.STAGENDAMENTOPERSONALIZADO,
                value.DTAGENDAMENTOPERSONALIZADO
            );

            return res.status(200).json(response);
        } catch (error) {
            console.error("Erro no ProdutoControllers.postAlteracoesPrecoProduto:", error);
            return res.status(500).json({ error: "Erro ProdutoControllers.postAlteracoesPrecoProduto" });
        }
    }

    async getProdutoPrecoClubePromocao(req, res) {
        let { idProduto, idPromocao, page, pageSize } = req.query;
        idProduto = idProduto ? idProduto : '';
        idPromocao = idPromocao ? idPromocao : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/produtos/produto-preco-clube-produtos.xsjs?idProduto=${encodeURIComponent(idProduto)}&idPromocao=${idPromocao}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl);

            return res.json(response.data);
        } catch (error) {
            console.error("erro no ProdutoControllers.getProdutoPrecoClubePromocao:", error);
            return res.status(500).json({ error: "Erro no servidor ao buscar produtos do clube." });
        }
    }

    async getPromocaoProdutoClube(req, res) {
        let { idPromocao, dataInicio, dataFim, status, page, pageSize } = req.query;
        idPromocao = idPromocao ? idPromocao : '';
        status = status ? status : '';
        dataInicio = dataInicio ? dataInicio : '';
        dataFim = dataFim ? dataFim : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/produtos/promocao-produto-clube.xsjs?idPromocao=${idPromocao}&dataInicio=${dataInicio}&dataFim=${dataFim}&status=${status}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl);

            return res.json(response.data);
        } catch (error) {
            console.error("erro no ProdutoControllers.getPromocaoProdutoClube:", error);
            return res.status(500).json({ error: "Erro no servidor ao buscar promoções do clube." });
        }
    }

    async getProdutoPrecoClube(req, res) {
        let { idEmpresa, idProduto, idPromocao, dataInicio, dataFim, status, page, pageSize } = req.query;
        idEmpresa = idEmpresa ? idEmpresa : '';
        idProduto = idProduto ? idProduto : '';
        idPromocao = idPromocao ? idPromocao : '';
        dataInicio = dataInicio ? dataInicio : '';
        dataFim = dataFim ? dataFim : '';
        status = status ? status : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {
            const apiUrl = `${url}/api/produtos/produto-preco-clube.xsjs?idEmpresa=${idEmpresa}&idProduto=${encodeURIComponent(idProduto)}&idPromocao=${idPromocao}&dataInicio=${dataInicio}&dataFim=${dataFim}&status=${status}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl);

            return res.json(response.data);
        } catch (error) {
            console.error("erro no ProdutoControllers.getProdutoPrecoClube:", error);
            return res.status(500).json({ error: "Erro no servidor ao buscar produtos do clube." });
        }
    }


    async putAlteracoesProdutoPrecoClube(req, res) {
        try {
            let {
                DTHORAFIMVIGENCIA,
                STATIVO,
                IDPROMOCAO,
                IDPRODUTO

            } = req.body;



            const response = await axios.put(`${url}/api/produtos/produto-preco-clube.xsjs`, [{
                DTHORAFIMVIGENCIA,
                STATIVO,
                IDPROMOCAO,
                IDPRODUTO
            }]);

            return res.status(200).json(response.data);
        } catch (error) {
            console.error("erro no ProdutoControllers.putAlteracoesPrecoProdutoClube:", error?.response?.data || error);
            return res.status(500).json({ error: error?.response?.data?.message || "Erro no servidor ao atualizar produtos do clube." });
        }
    }


    async postAlteracoesPrecoProdutoClube(req, res) {
        try {
            let {
                DSPROMOCAO,
                DTHORAINICIOVIGENCIA,
                DTHORAFIMVIGENCIA,
                PRODUTOS
            } = req.body;

            const response = await axios.post(`${url}/api/produtos/promocao-produto-clube.xsjs`, [{
                DSPROMOCAO,
                DTHORAINICIOVIGENCIA,
                DTHORAFIMVIGENCIA,
                PRODUTOS
            }]);

            return res.status(200).json(response.data);
        } catch (error) {
            console.error("erro no ProdutoControllers.postAlteracoesPrecoProdutoClube:", error?.response?.data || error);
            return res.status(500).json({ error: error?.response?.data?.message || "Erro no servidor ao cadastrar a promoção do clube." });
        }
    }

    async putPromocoesPrecoProdutoClube(req, res) {
        try {
            let {
                DSPROMOCAO,
                DTHORAINICIOVIGENCIA,
                DTHORAFIMVIGENCIA,
                STATIVO,
                IDPROMOCAO,
                PRODUTOS
            } = req.body;

            const response = await axios.put(`${url}/api/produtos/promocao-produto-clube.xsjs`, [{
                DSPROMOCAO,
                DTHORAINICIOVIGENCIA,
                DTHORAFIMVIGENCIA,
                STATIVO,
                IDPROMOCAO,
                PRODUTOS
            }]);

            return res.status(200).json(response.data);
        } catch (error) {
            console.error("erro no ProdutoControllers.putPromocoesPrecoProdutoClube:", error?.response?.data || error);
            return res.status(500).json({ error: error?.response?.data?.message || "Erro no servidor ao cadastrar a promoção do clube." });
        }
    }

    // Grava os produtos (PRODUTOPRECOCLUBE) vinculados a uma promoção já criada
    async postProdutosPrecoClube(req, res) {
        try {
            let {
                IDPROMOCAO,
                PRODUTOS
            } = req.body;

            if (!IDPROMOCAO) {
                return res.status(400).json({ error: "IDPROMOCAO não informado." });
            }
            if (!Array.isArray(PRODUTOS) || PRODUTOS.length === 0) {
                return res.status(400).json({ error: "Nenhum produto informado." });
            }

            const response = await axios.post(`${url}/api/produtos/produto-preco-clube-produtos.xsjs`, {
                IDPROMOCAO,
                PRODUTOS
            }, {
                maxBodyLength: Infinity,
                maxContentLength: Infinity
            });

            return res.status(200).json(response.data);
        } catch (error) {
            console.error("erro no ProdutoControllers.postProdutosPrecoClube:", error?.response?.data || error);
            return res.status(500).json({ error: error?.response?.data?.message || "Erro no servidor ao cadastrar produtos do clube." });
        }
    }
}

export default new ProdutoControllers();