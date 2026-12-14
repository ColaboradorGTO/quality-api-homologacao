import axios from "axios";
import 'dotenv/config';
const url = process.env.API_URL;

class ContaBancoControllers {

    async getListaContaBanco(req, res) {
        let { } = req.query;

        try {
            const apiUrl = `${url}/api/conta-banco.xsjs`;
            const response = await axios.get(apiUrl)
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ContaBancoControllers.getListaContaBanco:", error);
            return res.status(500).json({ error: "Erro ContaBancoControllers.getListaContaBanco" });
        }
    }
}

export default new ContaBancoControllers();