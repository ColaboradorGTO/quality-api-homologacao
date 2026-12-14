import axios from 'axios';
import 'dotenv/config';
const url = process.env.API_URL;
class VendasControllers {

    async getListaVendas(req, res) {
        try {
            const apiUrl = `${url}/api/venda/lista-venda.xsjs`
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no VendasControllers.getListaVendas:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaVendas" });

        }
    }

    async getListaVendaId(req, res) {
        let { idVenda } = req.query;
        try {
            const apiUrl = `${url}/api/venda/lista-venda.xsjs?id=${idVenda}`
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no VendasControllers.getListaVendaId:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaVendaId" });


        }

    }

    async getListaVendaClienteGerencia(req, res) {
        let { nnf, serie, idEmpresa, idVenda, idSubGrupoEmpresarial, cpfOUidVenda, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;
        nnf = nnf ? nnf : '';
        serie = serie ? serie : '';
        idEmpresa = idEmpresa ? idEmpresa : '';
        idVenda = idVenda ? idVenda : '';
        idSubGrupoEmpresarial = idSubGrupoEmpresarial ? idSubGrupoEmpresarial : '';
        cpfOUidVenda = cpfOUidVenda ? cpfOUidVenda : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {

            const apiUrl = `${url}/api/venda/lista-venda-cliente.xsjs?page=${page}&dtInicio=${dataPesquisaInicio}&dtFim=${dataPesquisaFim}&cpfouIdVenda=${cpfOUidVenda}&nnf=${nnf}&serie=${serie}&idSubgrupoEmpresarial=${idSubGrupoEmpresarial}&idEmpresa=${idEmpresa}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no VendasControllers.getListaVendaClienteGerencia:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaVendaClienteGerencia" });


        }

    }

    async getListaDetalheVendaCliente(req, res) {
        let { idVenda } = req.query;


        try {

            const apiUrl = `${url}/api/venda/lista-venda-cliente.xsjs?id=${idVenda}`
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no VendasControllers.getListaDetalheVendaCliente:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaDetalheVendaCliente" });


        }

    }

    async getListaVendasSaldo(req, res) {
        let { dataPesquisaInicio, dataPesquisaFim, idGrupoEmpresarial, idEmpresa, produtoPesquisado, ufPesquisa, idFornecedor, idGrupoGrade, idGrade, page, pageSize } = req.query;

        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        idGrupoEmpresarial = idGrupoEmpresarial ? idGrupoEmpresarial : '';
        produtoPesquisado = produtoPesquisado ? produtoPesquisado : '';
        idFornecedor = idFornecedor ? idFornecedor : '';
        idGrupoGrade = idGrupoGrade ? idGrupoGrade : '';
        idGrade = idGrade ? idGrade : '';
        ufPesquisa = ufPesquisa ? ufPesquisa : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {

            const apiUrl = `${url}/api/venda/movimentacao-saldo.xsjs?dataInicio=${dataPesquisaInicio}&dataFim=${dataPesquisaFim}&idGrupoEmpresarial=${idGrupoEmpresarial}&idEmpresa=${idEmpresa}&descricaoProduto=${produtoPesquisado}&uf=${ufPesquisa}&idFornecedor=${idFornecedor}&idGrupoGrade=${idGrupoGrade}&idGrade=${idGrade}&page=${page}&pageSize=${pageSize}`

            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no VendasControllers.getListaVendasSaldo:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaVendasSaldo" });


        }

    }

    async getListaRotatividade(req, res) {
        let { dataPesquisaInicio, dataPesquisaFim, idGrupoEmpresarial, idEmpresa, produtoPesquisado, ufPesquisa, idFornecedor, idGrupoGrade, idGrade, page, pageSize } = req.query;

        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        idGrupoEmpresarial = idGrupoEmpresarial ? idGrupoEmpresarial : '';
        produtoPesquisado = produtoPesquisado ? produtoPesquisado : '';
        idFornecedor = idFornecedor ? idFornecedor : '';
        idGrupoGrade = idGrupoGrade ? idGrupoGrade : '';
        idGrade = idGrade ? idGrade : '';
        ufPesquisa = ufPesquisa ? ufPesquisa : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {


            const apiUrl = `${url}/api/venda/rotatividade.xsjs?page=${page}&pageSize=${pageSize}&dataInicio=${dataPesquisaInicio}&dataFim=${dataPesquisaFim}&idGrupoEmpresarial=${idGrupoEmpresarial}&idEmpresa=${idEmpresa}&descricaoProduto=${produtoPesquisado}&uf=${ufPesquisa}&idFornecedor=${idFornecedor}&idGrupoGrade=${idGrupoGrade}&idGrade=${idGrade}`

            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no VendasControllers.getListaRotatividade:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaRotatividade" });


        }

    }

    async getListaVendaXML(req, res) {
        let { idVenda, idMarca, idEmpresa, stCancelado, stContigencia, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;
        idVenda = idVenda ? idVenda : '';
        idMarca = idMarca ? idMarca : '';
        idEmpresa = idEmpresa ? idEmpresa : '';
        stCancelado = stCancelado ? stCancelado : '';
        stContigencia = stContigencia ? stContigencia : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {
            const apiUrl = `${url}/api/venda/venda-xml.xsjs?id=${idVenda}&idGrupoEmpresarial=${idMarca}&idEmpresa=${idEmpresa}&stContingencia=${stContigencia}&stCancelado=${stCancelado}&dataInicio=${dataPesquisaInicio}&dataFim=${dataPesquisaFim}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no VendasControllers.getListaVendaXML:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaVendaXML" });


        }
    }

    async getListaVendasPrazoExcedido(req, res) {
        let { nnf, serie, idEmpresa, idVenda, idSubGrupoEmpresarial, cpfOUidVenda, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;
        nnf = nnf ? nnf : '';
        serie = serie ? serie : '';
        idEmpresa = idEmpresa ? idEmpresa : '';
        idVenda = idVenda ? idVenda : '';
        idSubGrupoEmpresarial = idSubGrupoEmpresarial ? idSubGrupoEmpresarial : '';
        cpfOUidVenda = cpfOUidVenda ? cpfOUidVenda : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {


            const apiUrl = `${url}/api/venda/vendas-prazo-excedido-troca.xsjs?id=${idVenda}&idEmpresa=${idEmpresa}&cpfouIdVenda=${cpfOUidVenda}&nnf=${nnf}&serie=${serie}&idGrupoEmpresarial=${idSubGrupoEmpresarial}&dtInicio=${dataPesquisaInicio}&dtFim=${dataPesquisaFim}&pageSize=${pageSize}&page=${page}`;

            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no VendasControllers.getListaVendasPrazoExcedido:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaVendasPrazoExcedido" });


        }
    }

    async getListaVendasGnre(req, res) {
        let { docEntry, chave, page, pageSize } = req.query;
        docEntry = docEntry ? docEntry : '';
        chave = chave ? chave : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {


            const apiUrl = `${url}/api/venda/lista-venda-gnre.xsjs?docEntry=${docEntry}&pageSize=${pageSize}&page=${page}`;

            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no VendasControllers.getListaVendasGnre:", error);
            return res.status(500).json({ error: "Erro VendasControllers.getListaVendasGnre" });


        }
    }

    async postAlterarVendasPrazoExcedido(req, res) {
        try {
            let {
                DIASAPOSCOMPRAR,
                IDPRODUTO,
                IDVENDA,
                IDVENDADETALHE,
                MOTIVOEXCECAO,
                QTD,
                TIPOTROCA,
                USERAUTORIZADOR,
                VRPRODUTO,
                VRTOTALLIQUIDO
            } = req.body;

            const response = await axios.post(`${url}/api/venda/vendas-prazo-excedido-troca.xsjs`, [{
                DIASAPOSCOMPRAR,
                IDPRODUTO,
                IDVENDA,
                IDVENDADETALHE,
                MOTIVOEXCECAO,
                QTD,
                TIPOTROCA,
                USERAUTORIZADOR,
                VRPRODUTO,
                VRTOTALLIQUIDO
            }]);
            return res.json(response.data);
        } catch (error) {
            console.error("Error no VendasControllers.postAlterarVendasPrazoExcedido:", error);
            return res.status(500).json({ error: error.message });
        }
    }
}

export default new VendasControllers();