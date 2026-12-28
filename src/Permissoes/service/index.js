export class PermissaoService {
    constructor(client) {
        this.client = client;
    }

    async updateFuncionarioDepartamento(
        ID,
        DEPARTAMENTO,
    ) {
        if (!ID)
            throw new Error("ID is required, services");

        const result = await this.client.atualizarFuncionarioDepartamento(
            ID,
            DEPARTAMENTO,
        )
        return result;
    }

    async createPerfilUsuarioMenu(
        IDUSUARIO,
        CRIAR,
        ALTERAR,
        IDMODULOADMINISTRATIVO,
        IDMODULOCOMERCIAL,
        IDMODULOCONTABILIDADE,
        IDMODULOFINANCEIRO,
        IDMODULOGERENCIA,
        IDMODULOINFORMATICA,
        IDMODULOMARKETING,
        IDMODULOCOMPRAS,
        IDMODULOCADASTRO,
        IDMODULOEXPEDICAO,
        IDMODULOCOMPRASADM,
        IDMODULOETIQUETAGEM,
        IDMODULOCONFERENCIACEGA,
        IDMODULOVOUCHER,
        IDMODULOMALOTE,
        IDMODULORH,
        IDUSERULTIMAALTERACAO,
        IDPERMISSAO,
        IDMODULORESUMOVENDAS,
        ADMINISTRADOR,
        N4,
        N3,
        N2,
        N1,
        IDMENU,
        IDMENUFILHO,
        IDMODULOPROMOCAO,
        IDMODULOPROVISAOFINANCEIRA
    ) {

        if (!IDUSUARIO)
            throw new Error("IDUSUARIO is required, services");
        if (!IDMENU)
            throw new Error("IDMENU is required, services");


        const result = await this.client.criarPerfilUsuarioMenu(
            IDUSUARIO,
            CRIAR,
            ALTERAR,
            IDMODULOADMINISTRATIVO,
            IDMODULOCOMERCIAL,
            IDMODULOCONTABILIDADE,
            IDMODULOFINANCEIRO,
            IDMODULOGERENCIA,
            IDMODULOINFORMATICA,
            IDMODULOMARKETING,
            IDMODULOCOMPRAS,
            IDMODULOCADASTRO,
            IDMODULOEXPEDICAO,
            IDMODULOCOMPRASADM,
            IDMODULOETIQUETAGEM,
            IDMODULOCONFERENCIACEGA,
            IDMODULOVOUCHER,
            IDMODULOMALOTE,
            IDMODULORH,
            IDUSERULTIMAALTERACAO,
            IDPERMISSAO,
            IDMODULORESUMOVENDAS,
            ADMINISTRADOR,
            N4,
            N3,
            N2,
            N1,
            IDMENU,
            IDMENUFILHO,
            IDMODULOPROMOCAO,
            IDMODULOPROVISAOFINANCEIRA
        )

        return result;
    }


    async updatePerfilusuario(
        ADMINISTRADOR,
        CRIAR,
        ALTERAR,
        N1,
        N2,
        N3,
        N4,
        STATIVO,
        IDPERFIL,
    ) {
        if (!IDPERFIL)
            throw new Error("IDUSUARIO is required, services");
        const result = await this.client.atualizarPerfilUsuario(
            ADMINISTRADOR,
            CRIAR,
            ALTERAR,
            N1,
            N2,
            N3,
            N4,
            STATIVO,
            IDPERFIL
        )
        return result;
    }


    async updatePerfilUsuarioMenu(
        IDUSUARIO,
        CRIAR,
        ALTERAR,
        STATIVO,
        IDMODULO,
        IDMODULOADMINISTRATIVO,
        IDMODULOCOMERCIAL,
        IDMODULOCONTABILIDADE,
        IDMODULOFINANCEIRO,
        IDMODULOGERENCIA,
        IDMODULOINFORMATICA,
        IDMODULOMARKETING,
        IDMODULOCOMPRAS,
        IDMODULOCADASTRO,
        IDMODULOEXPEDICAO,
        IDMODULOCOMPRASADM,
        IDMODULOETIQUETAGEM,
        IDMODULOCONFERENCIACEGA,
        IDMODULOVOUCHER,
        IDMODULOMALOTE,
        IDMODULORH,
        IDUSERULTIMAALTERACAO,
        IDPERMISSAO,
        IDMODULORESUMOVENDAS,
        IDMODULOPROMOCAO,
        IDMODULOPROVISAOFINANCEIRA,
        ADMINISTRADOR,
        N4,
        N3,
        N2,
        N1,
        IDMENU,
        IDMENUFILHO

    ) {
        if (!IDUSUARIO)
            throw new Error("IDUSUARIO is required, services");
        if (!IDMENU)
            throw new Error("IDMENU is required, services");
        if (!IDMENUFILHO)
            throw new Error("IDMENUFILHO is required, services");

        const result = await this.client.atualizarPerfilUsuarioMenu(
            IDUSUARIO,
            CRIAR,
            ALTERAR,
            STATIVO,
            IDMODULO,
            IDMODULOADMINISTRATIVO,
            IDMODULOCOMERCIAL,
            IDMODULOCONTABILIDADE,
            IDMODULOFINANCEIRO,
            IDMODULOGERENCIA,
            IDMODULOINFORMATICA,
            IDMODULOMARKETING,
            IDMODULOCOMPRAS,
            IDMODULOCADASTRO,
            IDMODULOEXPEDICAO,
            IDMODULOCOMPRASADM,
            IDMODULOETIQUETAGEM,
            IDMODULOCONFERENCIACEGA,
            IDMODULOVOUCHER,
            IDMODULOMALOTE,
            IDMODULORH,
            IDUSERULTIMAALTERACAO,
            IDPERMISSAO,
            IDMODULORESUMOVENDAS,
            IDMODULOPROMOCAO,
            IDMODULOPROVISAOFINANCEIRA,
            ADMINISTRADOR,
            N4,
            N3,
            N2,
            N1,
            IDMENU,
            IDMENUFILHO
        )



        return result;
    }

    async createMenuFilho(
        DSNOME,
        IDMENUPAI,
        URL,
    ) {
        if (!DSNOME)
            throw new Error("DSNOME is required, services");
        if (!IDMENUPAI)
            throw new Error("IDMENUPAI is required, services");
        if (!URL)
            throw new Error("URL is required, services");

        const result = await this.client.criarMenuFilho(
            DSNOME,
            IDMENUPAI,
            URL,
        )
        return result;
    }


    async updateMenuFilho(
        ID,
        DSNOME,
        IDMENUPAI,
        URL,
        STATIVO,
    ) {
        if (!ID)
            throw new Error("ID is required, services");
        if (!DSNOME)
            throw new Error("DSNOME is required, services");
        if (!IDMENUPAI)
            throw new Error("IDMENUPAI is required, services");
        if (!URL)
            throw new Error("URL is required, services");
        if (!STATIVO)
            throw new Error("STATIVO is required, services");
        const result = await this.client.atualizarMenuFilho(
            ID,
            DSNOME,
            IDMENUPAI,
            URL,
            STATIVO,
        )
        return result;
    }

}





