import axios from "axios";
import 'dotenv/config';
const url = process.env.API_URL;

class DespesasLojaControllers {

    async getListaDespesasLojaEmpresa(req, res) {
        let { idEmpresa, dataPesquisaInicio, dataPesquisaFim, pageSize, page } = req.query;
        idEmpresa = idEmpresa ? idEmpresa : '';
        dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
        dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
        pageSize = pageSize ? pageSize : '';
        page = page ? page : '';

        try {

            const apiUrl = `${url}/api/despesa-loja/empresa.xsjs?idEmpresa=${idEmpresa}&dataPesquisaInic=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no DespesasLojaControllers.getListaDespesasLojaEmpresa:", error);
            return res.status(500).json({ error: "Erro DespesasLojaControllers.getListaDespesasLojaEmpresa" });
        }
    }

    async getListaDespesasEmpresaGerencia(req, res) {
        let { idEmpresa, dataPesquisa, } = req.query;
        idEmpresa = idEmpresa ? idEmpresa : '';
        dataPesquisa = dataPesquisa ? dataPesquisa : '';

        try {
            const apiUrl = `${url}/api/despesa-loja/empresa.xsjs?idEmpresa=${idEmpresa}&dataPesquisa=${dataPesquisa}`;
            const response = await axios.get(apiUrl)
            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no DespesasLojaControllers.getListaDespesasEmpresaGerencia:", error);
            return res.status(500).json({ error: "Erro DespesasLojaControllers.getListaDespesasEmpresaGerencia" });
        }

    }

    async getListaTodasDespesasLojas(req, res) {
        let { idDespesas, pageSize, page } = req.query;

        try {
            idDespesas = idDespesas ? idDespesas : '';
            pageSize = pageSize ? pageSize : '';
            page = page ? page : '';

            const apiUrl = `${url}/api/despesa-loja/todos.xsjs?id=${idDespesas}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no DespesasLojaControllers.getListaTodasDespesasLojas:", error);
            return res.status(500).json({ error: "Erro DespesasLojaControllers.getListaTodasDespesasLojas" });
        }

    }

    async getListaDespesasLojaDashBoard(req, res) {
        let { idDespesaLoja, idEmpresa, dataPesquisa, page, pageSize } = req.query;

        idDespesaLoja = Number(idDespesaLoja) ? Number(idDespesaLoja) : '';
        idEmpresa = Number(idEmpresa) ? Number(idEmpresa) : '';
        dataPesquisa = dataPesquisa ? dataPesquisa : '';
        page = Number(page) ? Number(page) : '';
        pageSize = Number(pageSize) ? Number(pageSize) : '';

        try {

            const apiUrl = `${url}/api/dashboard/despesa-loja.xsjs?idDespesaLoja=${idDespesaLoja}&idEmpresa=${idEmpresa}&dataPesquisa=${dataPesquisa}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no DespesasLojaControllers.getListaDespesasLojaDashBoard:", error);
            return res.status(500).json({ error: "Erro DespesasLojaControllers.getListaDespesasLojaDashBoard" });
        }

    }

    async putDespesasLoja(req, res) {
        try {
            const despesas = Array.isArray(req.body) ? req.body : [req.body];

            const response = await axios.post(`${url}/api/despesa-loja/todos.xsjs`, despesas)
            return res.json(response.data);
        } catch (error) {
            console.error("Unable to connect to the database:", error);
            return res.status(500).json({ error: error.message });
        }

    }

    async postCadastrarDespesasLoja(req, res) {
        let {
            IDEMPRESA,
            IDUSR,
            DTDESPESA,
            IDCATEGORIARECEITADESPESA,
            DSHISTORIO,
            DSPAGOA,
            IDFUNCIONARIO,
            TPNOTA,
            NUNOTAFISCAL,
            VRDESPESA,
            STATIVO,
            STCANCELADO,

        } = req.body;

        try {

            if (!IDEMPRESA) {
                return res.status(400).json({ message: 'IDEMPRESA é obrigatório!' });
            }

            if (!IDUSR) {
                return res.status(400).json({ message: 'IDUSR é obrigatório!' });
            }

            if (!DTDESPESA) {
                return res.status(400).json({ message: 'DTDESPESA é obrigatório!' });
            }

            if (!IDCATEGORIARECEITADESPESA) {
                return res.status(400).json({ message: 'IDCATEGORIARECEITADESPESA é obrigatório!' });
            }

            if (!DSHISTORIO) {
                return res.status(400).json({ message: 'DSHISTORIO é obrigatório!' });
            }
            const response = await axios.post(`${url}/api/despesa-loja/todos.xsjs`, [{
                IDEMPRESA,
                IDUSR,
                DTDESPESA,
                IDCATEGORIARECEITADESPESA,
                DSHISTORIO,
                DSPAGOA,
                IDFUNCIONARIO,
                TPNOTA,
                NUNOTAFISCAL,
                VRDESPESA,
                STATIVO,
                STCANCELADO
            }])

            return res.status(200).json({ message: 'Despesa cadastrada com sucesso!' })
        } catch (error) {
            console.error("Erro no DespesasLojaControllers.postCadastrarDespesasLoja:", error);
            return res.status(500).json({ error: "Erro DespesasLojaControllers.postCadastrarDespesasLoja" });
        }
    }
}

export default new DespesasLojaControllers();