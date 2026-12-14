import axios from "axios";
import 'dotenv/config';

const url = process.env.API_URL;

class DescontoControllers {
  async getListaDescontoVendas(req, res) {
    let {
      idEmpresa,
      idMarca,
      dataPesquisaInicio,
      dataPesquisaFim,
      page, pageSize
    } = req.query;

    page = page ? page : '';
    pageSize = pageSize ? pageSize : '';
    idEmpresa = idEmpresa ? idEmpresa : '';
    idMarca = idMarca ? idMarca : '';
    dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
    dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
    try {
      const apiUrl = `${url}/api/financeiro/desconto-vendas.xsjs?page=${page}&idMarca=${idMarca}&idEmpresa=${idEmpresa}&dataInicial=${dataPesquisaInicio}&dataFinal=${dataPesquisaFim}`
      const response = await axios.get(apiUrl)

      return res.json(response.data);
    } catch (error) {
      console.error("Erro no DescontoControllers.getListaDescontoVendas:", error);
      return res.status(500).json({ error: "Erro DescontoControllers.getListaDescontoVendas" });

    }
  }

  async getListaDescontoMotivoVendas(req, res) {
    let {
      idEmpresa,
      idMarca,
      motivoDesconto,
      dataPesquisaInicio,
      dataPesquisaFim,
      page, pageSize
    } = req.query;

    idEmpresa = idEmpresa ? idEmpresa : '';
    idMarca = idMarca ? idMarca : '';
    motivoDesconto = motivoDesconto ? motivoDesconto : '';
    dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
    dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
    page = page ? page : '';
    pageSize = pageSize ? pageSize : '';
    try {
      const apiUrl = `${url}/api/financeiro/desconto-motivo-vendas.xsjs?page=${page}&pageSize${pageSize}&idMarca=${idMarca}&idEmpresa=${idEmpresa}&dataInicial=${dataPesquisaInicio}&dataFinal=${dataPesquisaFim}&dsmotdesc=${motivoDesconto}`
      const response = await axios.get(apiUrl)

      return res.json(response.data);
    } catch (error) {
      console.error("Erro no DescontoControllers.getListaDescontoMotivoVendas:", error);
      return res.status(500).json({ error: "Erro DescontoControllers.getListaDescontoMotivoVendas" });
    }
  }

  async getListaDescontoVendasSimplificada(req, res) {
    let {
      idEmpresa,
      idMarca,
      dataPesquisaInicio,
      dataPesquisaFim,
      page,
      pageSize
    } = req.query;

    idEmpresa = idEmpresa ? idEmpresa : '';
    idMarca = idMarca ? idMarca : '';
    dataPesquisaInicio = dataPesquisaInicio ? dataPesquisaInicio : '';
    dataPesquisaFim = dataPesquisaFim ? dataPesquisaFim : '';
    page = page ? page : '';
    pageSize = pageSize ? pageSize : '';
    try {
      const apiUrl = `${url}/api/financeiro/desconto-vendas-simplificado.xsjs?page=${page}&pageSize=${pageSize}&idMarca=${idMarca}&idEmpresa=${idEmpresa}&dataInicial=${dataPesquisaInicio}&dataFinal=${dataPesquisaFim}`
      const response = await axios.get(apiUrl)

      return res.json(response.data);
    } catch (error) {
      console.error("Erro no DescontoControllers.getListaDescontoVendasSimplificada:", error);
      return res.status(500).json({ error: "Erro DescontoControllers.getListaDescontoVendasSimplificada" });
    }
  }
}

export default new DescontoControllers();