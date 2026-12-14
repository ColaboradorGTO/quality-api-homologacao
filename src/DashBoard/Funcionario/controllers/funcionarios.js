import axios from "axios";
import 'dotenv/config';
import { FuncionarioServices } from "../service/index.js";
import { FuncionarioClient } from "../client/index.js";
const url = process.env.API_URL;

const funcionarioClient = new FuncionarioClient(url)
const funcionarioService = new FuncionarioServices(funcionarioClient);

class DashBoardFuncionariosControllers {

    async getListaFuncionarios(req, res,) {
        let { idEmpresa, page, pageSize } = req.query;

        idEmpresa = idEmpresa ? idEmpresa : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        try {

            const apiUrl = `${url}/api/dashboard/funcionario.xsjs?idEmpresa=${idEmpresa}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl);

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no DashBoardFuncionariosControllers.getListaFuncionarios:", error);
            return res.status(500).json({ error: "Erro DashBoardFuncionariosControllers.getListaFuncionarios" });
        }
    }
}

export default new DashBoardFuncionariosControllers(); 