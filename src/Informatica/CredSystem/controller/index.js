import axios from "axios";
import 'dotenv/config';
import { CredSystemInformaticaClient } from "../client/index.js";
import { CredSystemInformaticaServices } from "../service/index.js";

const url = process.env.API_URL;
const credSystemInformaticaClient = new CredSystemInformaticaClient(url);
const credSystemInformaticaServices = new CredSystemInformaticaServices(credSystemInformaticaClient);

class CredSystemInformaticaControllers {

    async getListaCadastroClienteCredSystem(req, res) {
        let { idEmpresa, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;

        try {
            idEmpresa = idEmpresa ? idEmpresa : '';
            dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
            dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
            page = page ? page : '';
            pageSize = pageSize ? pageSize : '';

            const apiUrl = `${url}/api/informatica/cadastro-cliente-credsystem.xsjs?idEmpresa=${idEmpresa}&dtInicio=${dataPesquisaInicio}&dtFim=${dataPesquisaFim}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no CredSystemInformaticaControllers.getListaCadastroClienteCredSystem:", error);
            return res.status(500).json({ error: "Erro CredSystemInformaticaControllers.getListaCadastroClienteCredSystem" });

        }
    }

    async getListaMeioPagamentoCredSystem(req, res) {
        let { idEmpresa, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;

        try {
            idEmpresa = idEmpresa ? idEmpresa : '';
            dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
            dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
            page = page ? page : '';
            pageSize = pageSize ? pageSize : '';

            const apiUrl = `${url}/api/informatica/meio-pagamento-credsystem.xsjs?idEmpresa=${idEmpresa}&dtInicio=${dataPesquisaInicio}&dtFim=${dataPesquisaFim}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no CredSystemInformaticaControllers.getListaMeioPagamentoCredSystem:", error);
            return res.status(500).json({ error: "Erro CredSystemInformaticaControllers.getListaMeioPagamentoCredSystem" });
        }
    }

    async getListaParceriaCredSystem(req, res) {
        let { idEmpresa, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;

        try {
            idEmpresa = idEmpresa ? idEmpresa : '';
            dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
            dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
            page = page ? page : '';
            pageSize = pageSize ? pageSize : '';
            const apiUrl = `${url}/api/informatica/parceria-credsystem.xsjs?idEmpresa=${idEmpresa}&dtInicio=${dataPesquisaInicio}&dtFim=${dataPesquisaFim}&page=${page}&pageSize=${pageSize}`
            const response = await axios.get(apiUrl)

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no CredSystemInformaticaControllers.getListaParceriaCredSystem:", error);
            return res.status(500).json({ error: "Erro CredSystemInformaticaControllers.getListaParceriaCredSystem" });
        }
    }
}


export default new CredSystemInformaticaControllers();