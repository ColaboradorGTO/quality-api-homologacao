import axios from "axios";
import 'dotenv/config';
import { FuncionarioClient } from '../client/index.js';
import { FuncionarioService } from '../services/index.js';
import funcionarioSchema from '../schema/index.js';
import { inativarFuncionarioSchema } from '../schema/funcionarioInativarSchema.js';
import funcionarioSchemaPut from '../schema/index.js';
import CriarFuncionarioSchema from '../schema/criarFuncionario.js';
import { funcionarioDescontoSchema } from '../schema/funcionarioDescontoSchema.js';
import { cadastroHashSchema } from "../schema/hashFuncionarioShema.js";

const url = process.env.API_URL;
const funcionarioClient = new FuncionarioClient(url)
const funcionarioService = new FuncionarioService(funcionarioClient);

class FuncionarioController {

  async getListaAtualizarFuncionario(req, res) {
    let { idFuncionario, page, pageSize } = req.query;
    idFuncionario = idFuncionario ? idFuncionario : '';
    page = page ? page : '';
    pageSize = pageSize ? pageSize : '';

    try {

      const apiUrl = `${url}/api/informatica/funcionario-loja.xsjs?page=${page}&pageSize=${pageSize}&id=${idFuncionario}`
      const response = await axios.get(apiUrl)
      if (response.status === 200) {
        return res.json(response.data);
      } else {
        return res.status(500).json({ message: "Erro ao buscar caixas." });
      }
    } catch (error) {
      console.error("Erro no FuncionarioController.getListaAtualizarFuncionario:", error);
      return res.status(500).json({ error: "Erro FuncionarioController.getListaAtualizarFuncionario" });

    }

  }

  async getListaFuncionariosLoja(req, res) {
    let { byId, idEmpresa, cpf, noFuncionarioCPF, situacao, page, pageSize } = req.query;

    try {
      byId = byId ? byId : '';
      idEmpresa = idEmpresa ? idEmpresa : '';
      cpf = cpf ? cpf : '';
      noFuncionarioCPF = noFuncionarioCPF ? noFuncionarioCPF : '';
      situacao = situacao ? situacao : '';
      page = page ? page : '';
      pageSize = pageSize ? pageSize : '';
      const apiUrl = `${url}/api/informatica/funcionario-loja.xsjs?id=${byId}&idEmpresa=${idEmpresa}&dsNomeFunc=${noFuncionarioCPF}&nuCPF=${cpf}&situacao=${situacao}&page=${page}&pagesize=${pageSize}`;

      const response = await axios.get(apiUrl)

      return res.json(response.data);
    } catch (error) {
      console.error("Erro no FuncionarioController.getListaFuncionariosLoja:", error);
      return res.status(500).json({ error: "Erro FuncionarioController.getListaFuncionariosLoja" });
    }

  }

  async getListaVendasContigenciaIformatica(req, res) {
    let { idEmpresa, dataPesquisaInicio, dataPesquisaFim, page, pageSize } = req.query;
    idEmpresa = idEmpresa ? idEmpresa : '';
    dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
    dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
    page = page ? page : '';
    pageSize = pageSize ? pageSize : '';

    try {

      const apiUrl = `${url}/api/informatica/lista-vendas-contingencia.xsjs?idEmpresa=${idEmpresa}&dataPesquisaInic=${dataPesquisaInicio}&dataPesquisaFim=${dataPesquisaFim}&page=${page}&pageSize=${pageSize}`
      const response = await axios.get(apiUrl)

      return res.json(response.data);

    } catch (error) {
      console.error("Erro no FuncionarioController.getListaVendasContigenciaIformatica:", error);
      return res.status(500).json({ error: "Erro FuncionarioController.getListaVendasContigenciaIformatica" });
    }

  }

  async putCadastrarHashFuncionario(req, res) {

    try {
      const { error, value } = cadastroHashSchema.validate(req.body, {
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

      const response = await funcionarioService.updateHash(

        value.SENHAHASH,
        value.ID

      );

      return res.status(200).json(response);
    } catch (error) {
      console.error("Erro no FuncionarioController.putCadastrarHashFuncionario:", error);
      return res.status(500).json({ error: "Erro no servidor" });
    }
  }

  async putFuncionarioLoja(req, res) {

    try {
      const { error, value } = funcionarioSchemaPut.validate(req.body, {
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

      const response = await funcionarioService.updateFuncionario(

        value.NOFUNCIONARIO,
        value.NUCPF,
        value.NOLOGIN,
        value.PWSENHA,
        value.IDEMPRESA,
        value.IDSUBGRUPOEMPRESARIAL,
        value.DSFUNCAO,
        value.IDFUNCIONARIO,
        value.DSTIPO,
        value.PERC,
        value.VALORSALARIO,
        value.VALORDISPONIVEL,
        value.MOTIVODESC,
        value.IDFUNCALTERACAO,
        value.STCONVENIO,
        value.STDESCONTOFOLHA,
        value.STLOJA,
        value.DATA_ADMISSAO,
        value.TELEFONE,
        value.STATIVO,
        value.DEPARTAMENTO,
        value.ID,
        value.SENHAHASH

      );

      return res.status(200).json(response);
    } catch (error) {
      console.error("Erro no FuncionarioController.putFuncionarioLoja:", error);
      return res.status(500).json({ error: "Erro no servidor" });
    }
  }

  async postFuncionarioLoja(req, res) {
    try {
      const { error, value } = CriarFuncionarioSchema.validate(req.body, {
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

      const response = await funcionarioService.createFuncionario(

        value.ID,
        value.IDFUNCIONARIO,
        value.IDSUBGRUPOEMPRESARIAL,
        value.IDEMPRESA,
        value.NOFUNCIONARIO,
        value.NUCPF,
        value.NOLOGIN,
        value.PWSENHA,
        value.DSFUNCAO,
        value.VALORSALARIO,
        value.PERC,
        value.STATIVO,
        value.DSTIPO,
        value.VALORDISPONIVEL,
        value.STCONVENIO,
        value.STDESCONTOFOLHA,
        value.STLOJA,
        value.DATA_ADMISSAO,
        value.TELEFONE,
        value.DEPARTAMENTO,
        value.SENHAHASH
      );

      return res.status(201).json(response);
    } catch (error) {
      console.error("Erro no FuncionarioController.postFuncionarioLoja:", error);
      return res.status(500).json({ error: "Erro no servidor" });
    }
  }

  async putInativarFuncionario(req, res) {
    try {
      const { error, value } = inativarFuncionarioSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
      });

      if (error) {
        return res.status(400).json({
          message: "Dados inválidos",
          errors: error.details.map(detail => ({
            field: detail.path.join("."),
            message: detail.message
          }))
        });
      }

      const response = await funcionarioService.inativarFuncionario(
        value.DATAULTIMAALTERACAO,
        value.DATA_DEMISSAO,
        value.STATIVO,
        value.ID

      );

      return res.status(200).json(response);
    } catch (error) {
      console.error("Erro no FuncionarioController.putInativarFuncionario:", error);
      return res.status(500).json({ error: "Erro no servidor" });
    }
  }

  async putFuncionarioDesconto(req, res) {
    try {
      const { error, value } = funcionarioDescontoSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
      });

      if (error) {
        return res.status(400).json({
          message: "Dados inválidos",
          errors: error.details.map(detail => ({
            field: detail.path.join("."),
            message: detail.message
          }))
        });
      }

      const response = await funcionarioService.updateFuncionarioDesconto(
        value.DTINICIODESC,
        value.DTFIMDESC,
        value.PERCDESCUSUAUTORIZADO,
        value.MOTIVODESC,
        value.IDFUNCALTERACAO,
        value.ID

      );

      return res.status(200).json(response);
    } catch (error) {
      console.error("Erro no FuncionarioController.putFuncionarioDesconto:", error);
      return res.status(500).json({ error: "Erro no servidor" });
    }
  }

}


export default new FuncionarioController();







