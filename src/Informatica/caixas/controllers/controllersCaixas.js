import axios from "axios";
import 'dotenv/config';
import { CaixaClient } from "../client/index.js";
import { caixaPutSchema } from "../schema/caixaPutSchema.js";
import { empresaDiarioSchema } from "../schema/empresaDiario.js";
import { caixaSchema } from "../schema/index.js";
import { todosCaixasSchema } from "../schema/todosCaixas.js";
import { caixaServices as CaixaServices } from "../services/index.js";

const url = process.env.API_URL;
const caixaClient = new CaixaClient(url);
const caixaServices = new CaixaServices(caixaClient);

class CaixaControllers {

    async getUf(req, res,) {

        try {
            const apiUrl = `${url}/api/informatica/uf-empresa.xsjs`
            const response = await axios.get(apiUrl);

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no CaixaControllers.getUf:", error);
            return res.status(500).json({ error: "Erro CaixaControllers.getUf" });
        }
    }

    async getListaCaixas(req, res) {
        let { idEmpresa, idCaixaWeb, dataUltimaAtualizacao, page, pageSize, byId } = req.query;

        try {
            idEmpresa = idEmpresa ? idEmpresa : '';
            idCaixaWeb = idCaixaWeb ? idCaixaWeb : '';
            dataUltimaAtualizacao = dataUltimaAtualizacao ? dataUltimaAtualizacao : '';
            page = page ? page : '';
            pageSize = pageSize ? pageSize : '';
            byId = byId ? byId : '';

            const apiUrl = `${url}/api/informatica/caixa.xsjs?idEmpresa=${idEmpresa}&id=${idCaixaWeb}&page=${page}&pageSize=${pageSize}&byId=${byId}`
            const response = await axios.get(apiUrl)


            return res.json(response.data);

        } catch (error) {
            console.error("Erro no CaixaControllers.getListaCaixas:", error);
            return res.status(500).json({ error: "Erro CaixaControllers.getListaCaixas" });
        }

    }

    async getListaCaixasID(req, res) {
        let { idCaixa } = req.query;
        if (!isNaN(idCaixa)) {
            try {
                const apiUrl = `${url}/api/informatica/caixa.xsjs?id=${idCaixa}`
                const response = await axios.get(apiUrl)
                if (response.status === 200) {
                    return res.json(response.data);
                } else {
                    return res.status(500).json({ message: "Erro ao buscar caixas." });
                }
            } catch (error) {
                console.error("Erro no CaixaControllers.getListaCaixasID:", error);
                return res.status(500).json({ error: "Erro CaixaControllers.getListaCaixasID" });
            }
        }
    }

    async postCaixaLojas(req, res) {

        try {
            const { error, value } = caixaSchema.validate(req.body, {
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

            const response = await caixaServices.createCaixa({
                IDEMPRESA: value.IDEMPRESA,
                DSCAIXA: value.DSCAIXA,
                NUULTNFCE: value.NUULTNFCE,
                NUSERIE: value.NUSERIE,
                TBEMISSAOFISCAL: value.TBEMISSAOFISCAL,
                NOIMPRESSORA: value.NOIMPRESSORA,
                NULINHAIMPRESSORA: value.NULINHAIMPRESSORA,
                DSPORTACOMUNICACAO: value.DSPORTACOMUNICACAO,
                NUBAUD: value.NUBAUD,
                NULINHAENTRECUPOM: value.NULINHAENTRECUPOM,
                STIMPRIMIRUMITEMPORLINHA: value.STIMPRIMIRUMITEMPORLINHA,
                STDANFCERESUMIDO: value.STDANFCERESUMIDO,
                STIGNORARTAGFORMATACAO: value.STIGNORARTAGFORMATACAO,
                STIMPRIMIRDESCACRESITEM: value.STIMPRIMIRDESCACRESITEM,
                STVIACONSUMIDOR: value.STVIACONSUMIDOR,
                STTEF: value.STTEF,
                STBALANCA: value.STBALANCA,
                STGAVETEIRO: value.STGAVETEIRO,
                STSANGRIA: value.STSANGRIA,
                VRMAXSANGRIA: value.VRMAXSANGRIA,
                STCONTROLAHORARIO: value.STCONTROLAHORARIO,
                HRINICIOLOGIN: value.HRINICIOLOGIN,
                HRFIMLOGIN: value.HRFIMLOGIN,
                STSTATUS: value.STSTATUS,
                DTULTALTERACAO: value.DTULTALTERACAO,
                NUSERIEPROD: value.NUSERIEPROD ?? 0,
                NUNFCEPROD: value.NUNFCEPROD ?? 0,
                NUSERIEHOM: value.NUSERIEHOM,
                NUNFCEHOM: value.NUNFCEHOM,
                STATIVO: value.STATIVO,
                VSSISTEMA: value.VSSISTEMA,
                STATUALIZA: value.STATUALIZA,
                STLIMPA: value.STLIMPA
            });

            return res.status(200).json(response);

        } catch (error) {
            console.error("Erro no CaixaControllers.postCaixaLojas", error);
            return res.status(500).json({ error: "Erro no servidor" });
        }
    }

    async putCaixaLoja(req, res) {

        try {
            const { error, value } = caixaPutSchema.validate(req.body, {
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

            const response = await caixaServices.updateCaixa({
                DSCAIXAWEB: value.DSCAIXAWEB,
                TBEMISSAOFISCAL: value.TBEMISSAOFISCAL,
                NOIMPRESSORA: value.NOIMPRESSORA,
                DSPORTACOMUNICACAO: value.DSPORTACOMUNICACAO,
                DTULTALTERACAO: value.DTULTALTERACAO,
                NUSERIEPROD: value.NUSERIEPROD,
                NUNFCEPROD: value.NUNFCEPROD,
                STTEF: value.STTEF,
                STATUALIZA: value.STATUALIZA,
                STLIMPA: value.STLIMPA,
                IDCAIXAWEB: value.IDCAIXAWEB,
            });

            return res.status(200).json(response);

        } catch (error) {
            console.error("Erro no CaixaControllers.putCaixaLoja", error);
            return res.status(500).json({ error: "Erro no servidor" });
        }
    }

    async putAtualizaEmpresaDiario(req, res) {

        try {
            const { error, value } = empresaDiarioSchema.validate(req.body, {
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

            const response = await caixaServices.updateEmpresaDiario({
                IDEMPRESA: value.IDEMPRESA,
                HORAATUALIZA: value.HORAATUALIZA,
                STATUALIZADIARIO: value.STATUALIZADIARIO,
                STLOJAABERTA: value.STLOJAABERTA,
                IDFUNCIONARIOSUPERVISOR: value.IDFUNCIONARIOSUPERVISOR
            });

            return res.status(200).json(response);

        } catch (error) {
            console.error("Erro no CaixaControllers.putAtualizaEmpresaDiario", error);
            return res.status(500).json({ error: "Erro no servidor" });
        }
    }

    async putAtualizarTodosCaixas(req, res) {

        try {
            const { error, value } = todosCaixasSchema.validate(req.body, {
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

            const response = await caixaServices.updaterTodosCaixas({
                STATUALIZA: value.STATUALIZA,
                STLIMPAR: value.STLIMPAR
            });

            return res.status(200).json(response);

        } catch (error) {
            console.error("Erro no CaixaControllers.putAtualizarTodosCaixas", error);
            return res.status(500).json({ error: "Erro no servidor" });
        }
    }

}

export default new CaixaControllers();