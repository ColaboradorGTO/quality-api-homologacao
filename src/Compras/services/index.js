export class ComprasService {
    constructor(client) {
        this.client = client;
    }

    async updateStatusPedido(IDRESUMOPEDIDO, IDANDAMENTO, IDRESPCANCELAMENTO, DSMOTIVOCANCELAMENTO, DTCANCELAMENTO, STCANCELADO) {
        if (!IDRESUMOPEDIDO) {
            throw new Error('ID do resumo do pedido é obrigatório.');
        }

        if (!IDRESPCANCELAMENTO) {
            throw new Error('ID do responsável pelo cancelamento é obrigatório.');
        }

        const response = await this.client.atualizarStatusPedido(IDRESUMOPEDIDO, IDANDAMENTO, IDRESPCANCELAMENTO, DSMOTIVOCANCELAMENTO, DTCANCELAMENTO, STCANCELADO);
        return response.data;
    }

    async updateDetalhePedido(
        idDetPedido,
        IDCOR,
        IDSUBGRUPOESTRUTURA,
        IDCATEGORIAPEDIDO,
        IDTIPOTECIDO,
        IDESTILO,
        IDFABRICANTE,
        IDLOCALEXPOSICAO,
        NUREF,
        DSPRODUTO,
        QTDTOTAL,
        NUCAIXA,
        UND,
        VRUNITBRUTO,
        DESC01,
        DESC02,
        DESC03,
        VRUNITLIQUIDO,
        VRVENDA,
        VRTOTAL,
        STECOMMERCE,
        STREDESOCIAL,
        VRCUSTOPRODATUAL,
        VRVENDAPRODATUAL,
        OBSPRODUTO,
        IDCATEGORIAS,
        STREPOSICAO,
        NUCODBARRAS,
        IDPRODUTO,
        IDRESPATUALIZACAO,
        GRADE,
        STPEDIDOPORINTEMEDIARIO,
        VRPERCIPI,
        VRIPI,
        VRPERCENCARGOS,
        VRENCARGOS
    ) {
        if (!idDetPedido) {
            throw new Error('ID do detalhe do pedido é obrigatório.');
        }

        if (!IDRESPATUALIZACAO) {
            throw new Error('ID do responsável pela atualização é obrigatório.');
        }

        const response = await this.client.atualizarDetalhePedido(
            idDetPedido,
            IDCOR,
            IDSUBGRUPOESTRUTURA,
            IDCATEGORIAPEDIDO,
            IDTIPOTECIDO,
            IDESTILO,
            IDFABRICANTE,
            IDLOCALEXPOSICAO,
            NUREF,
            DSPRODUTO,
            QTDTOTAL,
            NUCAIXA,
            UND,
            VRUNITBRUTO,
            DESC01,
            DESC02,
            DESC03,
            VRUNITLIQUIDO,
            VRVENDA,
            VRTOTAL,
            STECOMMERCE,
            STREDESOCIAL,
            VRCUSTOPRODATUAL,
            VRVENDAPRODATUAL,
            OBSPRODUTO,
            IDCATEGORIAS,
            STREPOSICAO,
            NUCODBARRAS,
            IDPRODUTO,
            IDRESPATUALIZACAO,
            GRADE,
            STPEDIDOPORINTEMEDIARIO,
            VRPERCIPI,
            VRIPI,
            VRPERCENCARGOS,
            VRENCARGOS
        );
        return response.data;
    }

    async updatePedido(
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
        STPEDIDOPORINTEMEDIARIO
    ) {
        if (!IDRESUMOPEDIDO) {
            throw new Error('ID do resumo do pedido é obrigatório.');
        }


        const response = await this.client.atualizarPedido(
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
            STPEDIDOPORINTEMEDIARIO
        );
        return response.data;
    }

    async updateCancelarPedido(
        IDRESUMOPEDIDO,
        IDANDAMENTO,
        IDRESPCANCELAMENTO,
        DSMOTIVOCANCELAMENTO,
        DTCANCELAMENTO,
        STCANCELADO
    ) {
        if (!IDRESUMOPEDIDO) {
            throw new Error('ID do resumo do pedido é obrigatório.');
        }


        const response = await this.client.cancelarPedido(
            IDRESUMOPEDIDO,
            IDANDAMENTO,
            IDRESPCANCELAMENTO,
            DSMOTIVOCANCELAMENTO,
            DTCANCELAMENTO,
            STCANCELADO
        );
        return response.data;
    }

    async updateReativarPedido(
        IDRESUMOPEDIDO,
        IDRESPREATIVACAO,
        TXTMOTIVOREATIVACAO
    ) {
        if (!IDRESUMOPEDIDO) {
            throw new Error('ID do resumo do pedido é obrigatório.');
        }


        const response = await this.client.reativarPedido(
            IDRESUMOPEDIDO,
            IDRESPREATIVACAO,
            TXTMOTIVOREATIVACAO
        );
        return response.data;
    }

    async updateFinalizarPedido(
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
        IDRESUMOPEDIDO
    ) {
        if (!IDRESUMOPEDIDO) {
            throw new Error('ID do resumo do pedido é obrigatório.');
        }


        const response = await this.client.atualizarFinalizandoPedido(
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
            IDRESUMOPEDIDO
        );
        return response.data;
    }

    async updateDistribuicaoHistorico(
        IDDISTRIBUICAOCOMPRASHISTORICO,
        IDPEDIDOCOMPRA,
        IDEMPRESA,
        IDFILIAL,
        CODBARRAS,
        QTDSUGESTAOALTERACAOHISTORICO,
        IDUSUARIOALTERACAO,
        FINALIZAR
    ) {
        if (!IDPEDIDOCOMPRA) {
            throw new Error('ID do pedido de compra é obrigatório.');
        }

        const response = await this.client.atualizarDistribuicaoHistorico(
            IDDISTRIBUICAOCOMPRASHISTORICO,
            IDPEDIDOCOMPRA,
            IDEMPRESA,
            IDFILIAL,
            CODBARRAS,
            QTDSUGESTAOALTERACAOHISTORICO,
            IDUSUARIOALTERACAO,
            FINALIZAR
        );
        return response.data;
    }

    async updateDistribuicaoHistoricoADM(
        IDPEDIDOCOMPRA,
        IDUSUARIO,
        FINALIZAR
    ) {
        if (!IDPEDIDOCOMPRA) {
            throw new Error('ID do pedido de compra é obrigatório.');
        }

        const response = await this.client.atualizarDistribuicaoHistoricoADM(
            IDPEDIDOCOMPRA,
            IDUSUARIO,
            FINALIZAR
        );
        return response.data;
    }

    async updateStatusProdutoPedido(
        IDDETALHEPEDIDO,
        STCANCELADO,
        IDRESPCANCELAMENTO,
        TXTOBSCANCELAMENTO,
        IDRESUMOPEDIDO
    ) {
        if (!IDDETALHEPEDIDO) {
            throw new Error('ID do detalhe do pedido é obrigatório.');
        }

        const response = await this.client.atualizarStatusProdutoPedido(
            IDDETALHEPEDIDO,
            STCANCELADO,
            IDRESPCANCELAMENTO,
            TXTOBSCANCELAMENTO,
            IDRESUMOPEDIDO
        );
        return response.data;
    }

    async updateFornecedor(
        IDFORNECEDOR,
        IDGRUPOEMPRESARIAL,
        IDSUBGRUPOEMPRESARIAL,
        MODPEDIDO,
        NORAZAOSOCIAL,
        NOFANTASIA,
        NUCNPJ,
        NUINSCESTADUAL,
        NUINSCMUNICIPAL,
        NUIBGE,
        EENDERECO,
        ENUMERO,
        ECOMPLEMENTO,
        EBAIRRO,
        ECIDADE,
        SGUF,
        NUCEP,
        EEMAIL,
        NUTELEFONE1,
        NUTELEFONE2,
        NUTELEFONE3,
        NOREPRESENTANTE,
        DTCADASTRO,
        DTULTATUALIZACAO,
        STATIVO,
        IDCONDPAGPADRAO,
        IDTRANSPORTADORAPADRAO,
        TPPEDIDOPADRAO,
        NOVENDEDORPADRAO,
        TPFRETEPADRAO,
        TPARQUIVOPADRAO,
        TPFISCALPADRAO,
        EMAILVENDEDORPADRAO
    ) {
        if (!IDFORNECEDOR) {
            throw new Error('ID do fornecedor é obrigatório.');
        }

        const response = await this.client.atualizarFornecedor(
            IDFORNECEDOR,
            IDGRUPOEMPRESARIAL,
            IDSUBGRUPOEMPRESARIAL,
            MODPEDIDO,
            NORAZAOSOCIAL,
            NOFANTASIA,
            NUCNPJ,
            NUINSCESTADUAL,
            NUINSCMUNICIPAL,
            NUIBGE,
            EENDERECO,
            ENUMERO,
            ECOMPLEMENTO,
            EBAIRRO,
            ECIDADE,
            SGUF,
            NUCEP,
            EEMAIL,
            NUTELEFONE1,
            NUTELEFONE2,
            NUTELEFONE3,
            NOREPRESENTANTE,
            DTCADASTRO,
            DTULTATUALIZACAO,
            STATIVO,
            IDCONDPAGPADRAO,
            IDTRANSPORTADORAPADRAO,
            TPPEDIDOPADRAO,
            NOVENDEDORPADRAO,
            TPFRETEPADRAO,
            TPARQUIVOPADRAO,
            TPFISCALPADRAO,
            EMAILVENDEDORPADRAO
        );
        return response.data;
    }

    async updateFornecedorFabricante(
        IDFABRICANTEFORN,
        IDFABRICANTE,
        IDFORNECEDOR,
        STATIVO
    ) {
        if (!IDFABRICANTEFORN) {
            throw new Error('ID do fabricante-fornecedor é obrigatório.');
        }

        const response = await this.client.atualizarFornecedorFabricante(
            IDFABRICANTEFORN,
            IDFABRICANTE,
            IDFORNECEDOR,
            STATIVO
        );
        return response.data;
    }

    async updateFabricanteFornecedor(
        IDFABRICANTEFORN,
        IDFABRICANTE,
        IDFORNECEDOR,
        STATIVO
    ) {
        if (!IDFABRICANTEFORN) {
            throw new Error('ID do fabricante-fornecedor é obrigatório.');
        }

        const response = await this.client.atualizarFabricanteFornecedor(
            IDFABRICANTEFORN,
            IDFABRICANTE,
            IDFORNECEDOR,
            STATIVO
        );
        return response.data;
    }

    async updateFabricante(
        IDFABRICANTE,
        DSFABRICANTE,
        DTULTATUALIZACAO,
        DTCADASTRO,
        STATIVO
    ) {
        if (!IDFABRICANTE) {
            throw new Error('ID do fabricante é obrigatório.');
        }

        const response = await this.client.atualizarFabricante(
            IDFABRICANTE,
            DSFABRICANTE,
            DTULTATUALIZACAO,
            DTCADASTRO,
            STATIVO
        );
        return response.data;
    }

    async updateCategoriaPedidos(
        IDCATEGORIAPEDIDO,
        DSCATEGORIAPEDIDO,
        TIPOPEDIDO,
        STATIVO
    ) {
        if (!IDCATEGORIAPEDIDO) {
            throw new Error('ID da categoria de pedido é obrigatório.');
        }

        const response = await this.client.atualizarCategoriaPedidos(
            IDCATEGORIAPEDIDO,
            DSCATEGORIAPEDIDO,
            TIPOPEDIDO,
            STATIVO
        );
        return response.data;
    }

    async updateEstilos(
        IDVINCESTILOSESTRUTURA,
        IDGRUPOESTRUTURAANTIGA,
        IDESTILO,
        DSESTILO,
        IDGRUPOESTRUTURA,
        STATIVO
    ) {
        if (!IDESTILO) {
            throw new Error('ID do estilo é obrigatório.');
        }

        const response = await this.client.atualizarEstilos(
            IDVINCESTILOSESTRUTURA,
            IDGRUPOESTRUTURAANTIGA,
            IDESTILO,
            DSESTILO,
            IDGRUPOESTRUTURA,
            STATIVO
        );
        return response.data;
    }

    async updateTipoTecidos(
        IDTPTECIDO,
        DSTIPOTECIDO,
        DSSIGLA,
        STATIVO,
        IDFUNCIONARIO
    ) {
        if (!IDTPTECIDO) {
            throw new Error('ID do tipo de tecido é obrigatório.');
        }

        const response = await this.client.atualizarTipoTecidos(
            IDTPTECIDO,
            DSTIPOTECIDO,
            DSSIGLA,
            STATIVO,
            IDFUNCIONARIO
        );
        return response.data;
    }

    async updateCores(
        IDGRUPOCOR,
        DSCOR,
        DSSIGLA,
        STATIVO,
        IDFUNCIONARIO,
        IDCOR
    ) {
        if (!IDCOR) {
            throw new Error('ID da cor é obrigatório.');
        }

        const response = await this.client.atualizarCores(
            IDGRUPOCOR,
            DSCOR,
            DSSIGLA,
            STATIVO,
            IDFUNCIONARIO,
            IDCOR
        );
        return response.data;
    }

    async updateUnidadeMedida(
        IDUNIDADEMEDIDA,
        DSUNIDADE,
        DSSIGLA,
        DTCADASTRO,
        DTULTATUALIZACAO,
        STATIVO
    ) {
        if (!IDUNIDADEMEDIDA) {
            throw new Error('ID da Unidade de Medida é obrigatório.');
        }

        const response = await this.client.atualizarUnidadeMedida(
            IDUNIDADEMEDIDA,
            DSUNIDADE,
            DSSIGLA,
            DTCADASTRO,
            DTULTATUALIZACAO,
            STATIVO
        );
        return response.data;
    }

    async updateGrupoEstrutura(
        IDGRUPOESTRUTURA,
        IDGRUPOEMPRESARIAL,
        DSGRUPOESTRUTURA,
        STATIVO
    ) {
        if (!IDGRUPOESTRUTURA) {
            throw new Error('ID do Grupo de Estrutura é obrigatório.');
        }

        const response = await this.client.atualizarGrupoEstrutura(
            IDGRUPOESTRUTURA,
            IDGRUPOEMPRESARIAL,
            DSGRUPOESTRUTURA,
            STATIVO
        );
        return response.data;
    }

    async updateSubGrupoEstrutura(
        IDGRUPOESTRUTURAANTIGA,
        IDGRUPOESTRUTURA,
        DSSUBGRUPOESTRUTURA,
        DSSUBGRUPOESTRUTURAFIM,
        CODSUBGRUPOESTRUTURA,
        IDSUBGRUPOESTRUTURA,
        STATIVO
    ) {
        if (!IDGRUPOESTRUTURA) {
            throw new Error('ID do Grupo de Estrutura é obrigatório.');
        }

        const response = await this.client.atualizarSubGrupoEstrutura(
            IDGRUPOESTRUTURAANTIGA,
            IDGRUPOESTRUTURA,
            DSSUBGRUPOESTRUTURA,
            DSSUBGRUPOESTRUTURAFIM,
            CODSUBGRUPOESTRUTURA,
            IDSUBGRUPOESTRUTURA,
            STATIVO
        );
        return response.data;
    }

    async updateCondicaoPagamento(
        IDCONDICAOPAGAMENTO,
        IDGRUPOEMPRESARIAL,
        DSCONDICAOPAG,
        STPARCELADO,
        NUPARCELAS,
        NUNDIA1PAG,
        NUNDIA2PAG,
        NUNDIA3PAG,
        NUNDIA4PAG,
        NUNDIA5PAG,
        NUNDIA6PAG,
        NUNDIA7PAG,
        NUNDIA8PAG,
        NUNDIA9PAG,
        NUNDIA10PAG,
        NUNDIA11PAG,
        NUNDIA12PAG,
        DTULTALTERACAO,
        QTDDIAS,
        DSTPDOCUMENTO,
        STATIVO,
        IDTPDOCUMENTO
    ) {
        if (!IDCONDICAOPAGAMENTO) {
            throw new Error('ID da Condição de Pagamento é obrigatório.');
        }

        const response = await this.client.atualizarCondicaoPagamento(
            IDCONDICAOPAGAMENTO,
            IDGRUPOEMPRESARIAL,
            DSCONDICAOPAG,
            STPARCELADO,
            NUPARCELAS,
            NUNDIA1PAG,
            NUNDIA2PAG,
            NUNDIA3PAG,
            NUNDIA4PAG,
            NUNDIA5PAG,
            NUNDIA6PAG,
            NUNDIA7PAG,
            NUNDIA8PAG,
            NUNDIA9PAG,
            NUNDIA10PAG,
            NUNDIA11PAG,
            NUNDIA12PAG,
            DTULTALTERACAO,
            QTDDIAS,
            DSTPDOCUMENTO,
            STATIVO,
            IDTPDOCUMENTO
        );
        return response.data;
    }

    async updateTransportador(
        IDTRANSPORTADORA,
        IDGRUPOEMPRESARIAL,
        IDSUBGRUPOEMPRESARIAL,
        NORAZAOSOCIAL,
        NOFANTASIA,
        NUCNPJ,
        NUINSCESTADUAL,
        NUINSCMUNICIPAL,
        NUIBGE,
        EENDERECO,
        ENUMERO,
        ECOMPLEMENTO,
        EBAIRRO,
        ECIDADE,
        SGUF,
        NUCEP,
        EEMAIL,
        NUTELEFONE1,
        NUTELEFONE2,
        NUTELEFONE3,
        NOREPRESENTANTE,
        DTCADASTRO,
        DTULTATUALIZACAO,
        STATIVO
    ) {
        if (!IDTRANSPORTADORA) {
            throw new Error('ID do Transportador é obrigatório.');
        }

        const response = await this.client.atualizarTransportador(
            IDTRANSPORTADORA,
            IDGRUPOEMPRESARIAL,
            IDSUBGRUPOEMPRESARIAL,
            NORAZAOSOCIAL,
            NOFANTASIA,
            NUCNPJ,
            NUINSCESTADUAL,
            NUINSCMUNICIPAL,
            NUIBGE,
            EENDERECO,
            ENUMERO,
            ECOMPLEMENTO,
            EBAIRRO,
            ECIDADE,
            SGUF,
            NUCEP,
            EEMAIL,
            NUTELEFONE1,
            NUTELEFONE2,
            NUTELEFONE3,
            NOREPRESENTANTE,
            DTCADASTRO,
            DTULTATUALIZACAO,
            STATIVO
        );
        return response.data;
    }

    async updateImagem(
        STATIVO,
        IDIMAGEM
    ) {
        if (!IDIMAGEM) {
            throw new Error('ID da Imagem é obrigatório.');
        }

        const response = await this.client.atualizarImagem(
            STATIVO,
            IDIMAGEM
        );
        return response.data;
    }

    async updateImagemProduto(
        IDIMAGEMPRODUTO,
        STATIVO
    ) {
        if (!IDIMAGEMPRODUTO) {
            throw new Error('ID da Imagem do Produto é obrigatório.');
        }

        const response = await this.client.atualizarProdutoImagem(
            IDIMAGEMPRODUTO,
            STATIVO
        );
        return response.data;
    }

    async updateListaPromocao(
        DSPROMOCAOMARKETING,
        DTHORAINICIO,
        DTHORAFIM,
        TPAPLICADOA,
        APARTIRDEQTD,
        APARTIRDOVLR,
        TPFATORPROMO,
        FATORPROMOVLR,
        FATORPROMOPERC,
        TPAPARTIRDE,
        VLPRECOPRODUTO,
        STEMPRESAPROMO,
        STDETPROMOORIGEM,
        STDETPROMODESTINO
    ) {
        
        const response = await this.client.atualizarListaPromocao(
            DSPROMOCAOMARKETING,
            DTHORAINICIO,
            DTHORAFIM,
            TPAPLICADOA,
            APARTIRDEQTD,
            APARTIRDOVLR,
            TPFATORPROMO,
            FATORPROMOVLR,
            FATORPROMOPERC,
            TPAPARTIRDE,
            VLPRECOPRODUTO,
            STEMPRESAPROMO,
            STDETPROMOORIGEM,
            STDETPROMODESTINO
        );
        return response.data;
    }

    async updateAndamentoPedido(
        IDRESUMOPEDIDO,
        IDANDAMENTO,
        TXTOBSDEVPEDIDO
    ) {
        
        const response = await this.client.atualizarAndamentoPedido(
            IDRESUMOPEDIDO,
            IDANDAMENTO,
            TXTOBSDEVPEDIDO
        );
        return response.data;
    }

    async createDetalhePedido(
        IDRESUMOPEDIDO,
        IDCOR,
        IDSUBGRUPOESTRUTURA,
        IDCATEGORIAPEDIDO,
        IDTIPOTECIDO,
        IDESTILO,
        IDFABRICANTE,
        IDLOCALEXPOSICAO,
        NUREF,
        DSPRODUTO,
        QTDTOTAL,
        NUCAIXA,
        UND,
        VRUNITBRUTO,
        DESC01,
        DESC02,
        DESC03,
        VRUNITLIQUIDO,
        VRVENDA,
        VRTOTAL,
        STRECEBIDO,
        STECOMMERCE,
        STREDESOCIAL,
        STCANCELADO,
        VRCUSTOPRODATUAL,
        VRVENDAPRODATUAL,
        OBSPRODUTO,
        STTRANSFORMADO,
        IDCATEGORIAS,
        STREPOSICAO,
        NUCODBARRAS,
        IDPRODUTO,
        IDRESPCADASTRO,
        GRADE,
        STPEDIDOPORINTEMEDIARIO,
        VRPERCIPI,
        VRIPI,
        VRPERCENCARGOS,
        VRENCARGOS
    ) {
        if (!IDRESUMOPEDIDO) {
            throw new Error('ID do resumo do pedido é obrigatório.');
        }

        const response = await this.client.criarDetalhePedido(
            IDRESUMOPEDIDO,
            IDCOR,
            IDSUBGRUPOESTRUTURA,
            IDCATEGORIAPEDIDO,
            IDTIPOTECIDO,
            IDESTILO,
            IDFABRICANTE,
            IDLOCALEXPOSICAO,
            NUREF,
            DSPRODUTO,
            QTDTOTAL,
            NUCAIXA,
            UND,
            VRUNITBRUTO,
            DESC01,
            DESC02,
            DESC03,
            VRUNITLIQUIDO,
            VRVENDA,
            VRTOTAL,
            STRECEBIDO,
            STECOMMERCE,
            STREDESOCIAL,
            STCANCELADO,
            VRCUSTOPRODATUAL,
            VRVENDAPRODATUAL,
            OBSPRODUTO,
            STTRANSFORMADO,
            IDCATEGORIAS,
            STREPOSICAO,
            NUCODBARRAS,
            IDPRODUTO,
            IDRESPCADASTRO,
            GRADE,
            STPEDIDOPORINTEMEDIARIO,
            VRPERCIPI,
            VRIPI,
            VRPERCENCARGOS,
            VRENCARGOS
        );
        return response.data;
    }

    async createEstilo(
        IDGRUPOESTRUTURAANTIGA,
        IDVINCESTILOSESTRUTURA,
        IDESTILO,
        DSESTILO,
        IDGRUPOESTRUTURA,
        STATIVO
    ) {
        if (!IDGRUPOESTRUTURA) {
            throw new Error('ID do grupo de estrutura é obrigatório.');
        }

        const response = await this.client.criarEstilo(
            IDGRUPOESTRUTURAANTIGA,
            IDVINCESTILOSESTRUTURA,
            IDESTILO,
            DSESTILO,
            IDGRUPOESTRUTURA,
            STATIVO
        );
        return response.data;
    }

    async createCor(
        IDGRUPOCOR,
        DSCOR,
        STATIVO,
        IDFUNCIONARIO
    ) {
        if (!IDGRUPOCOR) {
            throw new Error('ID do grupo de cor é obrigatório.');
        }

        const response = await this.client.criarCor(
            IDGRUPOCOR,
            DSCOR,
            STATIVO,
            IDFUNCIONARIO
        );
        return response.data;
    }

    async createUnidadeMedida(
        DSUNIDADE,
        DSSIGLA,
        DTCADASTRO,
        DTULTATUALIZACAO,
        STATIVO
    ) {
        if (!DSUNIDADE) {
            throw new Error('DSUNIDADE é obrigatório.');
        }

        const response = await this.client.criarUnidadeMedida(
            DSUNIDADE,
            DSSIGLA,
            DTCADASTRO,
            DTULTATUALIZACAO,
            STATIVO
        );
        return response.data;
    }

    async createSubGrupoEstrutura(
        IDGRUPOESTRUTURA,
        DSSUBGRUPOESTRUTURA,
        DSSUBGRUPOESTRUTURAFIM,
        CODSUBGRUPOESTRUTURA,
        IDSUBGRUPOESTRUTURA,
        STATIVO
    ) {
        if (!IDGRUPOESTRUTURA) {
            throw new Error('ID do Grupo de Estrutura é obrigatório.');
        }

        const response = await this.client.criarSubGrupoEstrutura(
            IDGRUPOESTRUTURA,
            DSSUBGRUPOESTRUTURA,
            DSSUBGRUPOESTRUTURAFIM,
            CODSUBGRUPOESTRUTURA,
            IDSUBGRUPOESTRUTURA,
            STATIVO
        );
        return response.data;
    }
    
    async createGrupoEstrutura(
        DSGRUPOESTRUTURA,
        IDGRUPOEMPRESARIAL,
        STATIVO
    ) {

        if (!DSGRUPOESTRUTURA) {
            throw new Error('DSGRUPOESTRUTURA é obrigatório.');
        }

        const response = await this.client.criarGrupoEstrutura(
            DSGRUPOESTRUTURA,
            IDGRUPOEMPRESARIAL,
            STATIVO
        );
        return response.data;
    }

    async createCategoriaPedidos(
        DSCATEGORIAPEDIDO,
        TIPOPEDIDO,
        STATIVO
    ) {

        if (!DSCATEGORIAPEDIDO) {
            throw new Error('DSCATEGORIAPEDIDO é obrigatório.');
        }

        const response = await this.client.criarCategoriaPedidos(
            DSCATEGORIAPEDIDO,
            TIPOPEDIDO,
            STATIVO
        );
        return response.data;
    }

    async createVinculoCategoriaPedido(
        IDCATEGORIAPEDIDO,
        IDTAMANHO,
        STATIVO
    ) {

        if (!IDCATEGORIAPEDIDO) {
            throw new Error('IDCATEGORIAPEDIDO é obrigatório.');
        }

        const response = await this.client.criarVinculoCategoriaPedido(
            IDCATEGORIAPEDIDO,
            IDTAMANHO,
            STATIVO
        );
        return response.data;
    }
    
    async createCondicaoPagamento(
         IDGRUPOEMPRESARIAL,
        DSCONDICAOPAG,
        STPARCELADO,
        NUPARCELAS,
        NUNDIA1PAG,
        NUNDIA2PAG,
        NUNDIA3PAG,
        NUNDIA4PAG,
        NUNDIA5PAG,
        NUNDIA6PAG,
        NUNDIA7PAG,
        NUNDIA8PAG,
        NUNDIA9PAG,
        NUNDIA10PAG,
        NUNDIA11PAG,
        NUNDIA12PAG,
        IDTPDOCUMENTO,
        DTULTALTERACAO,
        STATIVO,
        QTDDIAS
    ) {

        const response = await this.client.criarCondicaoPagamento(
            IDGRUPOEMPRESARIAL,
            DSCONDICAOPAG,
            STPARCELADO,
            NUPARCELAS,
            NUNDIA1PAG,
            NUNDIA2PAG,
            NUNDIA3PAG,
            NUNDIA4PAG,
            NUNDIA5PAG,
            NUNDIA6PAG,
            NUNDIA7PAG,
            NUNDIA8PAG,
            NUNDIA9PAG,
            NUNDIA10PAG,
            NUNDIA11PAG,
            NUNDIA12PAG,
            IDTPDOCUMENTO,
            DTULTALTERACAO,
            STATIVO,
            QTDDIAS
        );
        return response.data;
    }
    
    async createCadastroTransportador(
        IDGRUPOEMPRESARIAL,
        IDSUBGRUPOEMPRESARIAL,
        NORAZAOSOCIAL,
        NOFANTASIA,
        NUCNPJ,
        NUINSCESTADUAL,
        NUINSCMUNICIPAL,
        NUIBGE,
        EENDERECO,
        ENUMERO,
        ECOMPLEMENTO,
        EBAIRRO,
        ECIDADE,
        SGUF,
        NUCEP,
        EEMAIL,
        NUTELEFONE1,
        NUTELEFONE2,
        NUTELEFONE3,
        NOREPRESENTANTE,
        DTCADASTRO,
        DTULTATUALIZACAO,
        STATIVO
    ) {

        const response = await this.client.criarCadastroTransportador(
            IDGRUPOEMPRESARIAL,
            IDSUBGRUPOEMPRESARIAL,
            NORAZAOSOCIAL,
            NOFANTASIA,
            NUCNPJ,
            NUINSCESTADUAL,
            NUINSCMUNICIPAL,
            NUIBGE,
            EENDERECO,
            ENUMERO,
            ECOMPLEMENTO,
            EBAIRRO,
            ECIDADE,
            SGUF,
            NUCEP,
            EEMAIL,
            NUTELEFONE1,
            NUTELEFONE2,
            NUTELEFONE3,
            NOREPRESENTANTE,
            DTCADASTRO,
            DTULTATUALIZACAO,
            STATIVO
        );
        return response.data;
    }
    
    async createFabricante(
        DSFABRICANTE,
        DTCADASTRO,
        DTULTATUALIZACAO,
        STATIVO,
    ) {

        const response = await this.client.criarFabricante(
            DSFABRICANTE,
            DTCADASTRO,
            DTULTATUALIZACAO,
            STATIVO,
        );
        return response.data;
    }
    
    async createFabricanteFornecedor(
        IDFABRICANTE,
        IDFORNECEDOR,
        STATIVO,
    ) {

        const response = await this.client.criarFabricanteFornecedor(
            IDFABRICANTE,
            IDFORNECEDOR,
            STATIVO,
        );
        return response.data;
    }
  
    async createFornecedorFabricante(
        IDFABRICANTE,
        IDFORNECEDOR,
        STATIVO,
    ) {

        const response = await this.client.criarFornecedorFabricante(
            IDFABRICANTE,
            IDFORNECEDOR,
            STATIVO,
        );
        return response.data;
    }

    async createFornecedor(
        IDGRUPOEMPRESARIAL,
        IDSUBGRUPOEMPRESARIAL,
        MODPEDIDO,
        NORAZAOSOCIAL,
        NOFANTASIA,
        NUCNPJ,
        NUINSCESTADUAL,
        NUINSCMUNICIPAL,
        NUIBGE,
        EENDERECO,
        ENUMERO,
        ECOMPLEMENTO,
        EBAIRRO,
        ECIDADE,
        SGUF,
        NUCEP,
        EEMAIL,
        NUTELEFONE1,
        NUTELEFONE2,
        NUTELEFONE3,
        NOREPRESENTANTE,
        DTCADASTRO,
        DTULTATUALIZACAO,
        STATIVO,
        IDCONDPAGPADRAO,
        IDTRANSPORTADORAPADRAO,
        TPPEDIDOPADRAO,
        NOVENDEDORPADRAO,
        TPFRETEPADRAO,
        TPARQUIVOPADRAO,
        TPFISCALPADRAO,
        EMAILVENDEDORPADRAO
    ) {
        if (!IDGRUPOEMPRESARIAL) {
            throw new Error('ID do grupo empresarial é obrigatório.');
        }

        const response = await this.client.criarFornecedor(
            IDGRUPOEMPRESARIAL,
            IDSUBGRUPOEMPRESARIAL,
            MODPEDIDO,
            NORAZAOSOCIAL,
            NOFANTASIA,
            NUCNPJ,
            NUINSCESTADUAL,
            NUINSCMUNICIPAL,
            NUIBGE,
            EENDERECO,
            ENUMERO,
            ECOMPLEMENTO,
            EBAIRRO,
            ECIDADE,
            SGUF,
            NUCEP,
            EEMAIL,
            NUTELEFONE1,
            NUTELEFONE2,
            NUTELEFONE3,
            NOREPRESENTANTE,
            DTCADASTRO,
            DTULTATUALIZACAO,
            STATIVO,
            IDCONDPAGPADRAO,
            IDTRANSPORTADORAPADRAO,
            TPPEDIDOPADRAO,
            NOVENDEDORPADRAO,
            TPFRETEPADRAO,
            TPARQUIVOPADRAO,
            TPFISCALPADRAO,
            EMAILVENDEDORPADRAO
        );
        return response.data;
    }

    async createImagemProduto(
        IDRESUMOPEDIDO,
        NUREF,
        IMAGEM,
        STATIVO,
        IDPRODIMAGEM
    ) {

        const response = await this.client.criarImagemProduto(
            IDRESUMOPEDIDO,
            NUREF,
            IMAGEM,
            STATIVO,
            IDPRODIMAGEM
        );
        return response.data;
    }

     async createListaPromocao(
        DSPROMOCAOMARKETING,
        DTHORAINICIO,
        DTHORAFIM,
        TPAPLICADOA,
        APARTIRDEQTD,
        APARTIRDOVLR,
        TPFATORPROMO,
        FATORPROMOVLR,
        FATORPROMOPERC,
        TPAPARTIRDE,
        VLPRECOPRODUTO,
        STEMPRESAPROMO,
        STDETPROMOORIGEM,
        STDETPROMODESTINO
    ) {
        
        const response = await this.client.criarListaPromocao(
            DSPROMOCAOMARKETING,
            DTHORAINICIO,
            DTHORAFIM,
            TPAPLICADOA,
            APARTIRDEQTD,
            APARTIRDOVLR,
            TPFATORPROMO,
            FATORPROMOVLR,
            FATORPROMOPERC,
            TPAPARTIRDE,
            VLPRECOPRODUTO,
            STEMPRESAPROMO,
            STDETPROMOORIGEM,
            STDETPROMODESTINO
        );
        return response.data;
    }
}

