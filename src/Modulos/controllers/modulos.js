import axios from "axios";
import 'dotenv/config';
const url = process.env.API_URL;

class ModulosControllers {

    async getListaPerfilUsuario(req, res) {
        let { idUsuario, page, pageSize, idMenuPai, idPerfil } = req.query;
        idUsuario = idUsuario ? idUsuario : '';
        idMenuPai = idMenuPai ? idMenuPai : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';
        idPerfil = idPerfil ? idPerfil : '';
        try {

            const apiUrl = `${url}/api/perfilUsuario/perfilUsuarioMenu.xsjs?idUsuario=${idUsuario}&idPerfil=${Number(idPerfil)}`;

            const response = await axios.get(apiUrl);

            return res.json(response.data);
        } catch (error) {
            console.error("ModulosControllers.getListaPerfilUsuario:", error.code || '', error.message);

            return res.status(500).json({
                message: 'Erro interno ao buscar menus do usuário.',
            });
        }
    }

    async getListaMenusPorUsuario(req, res) {
        let { idUsuario, idMenuFilho, idPerfil, page, pageSize } = req.query;

        idUsuario = idUsuario ? idUsuario : '';
        idMenuFilho = idMenuFilho ? idMenuFilho : '';
        idPerfil = idPerfil ? idPerfil : '';
        page = page ? page : '';
        pageSize = pageSize ? pageSize : '';

        try {

            const apiUrl = `${url}/api/perfilUsuario/menus-usuario-exececao.xsjs?idUsuario=${idUsuario}&idMenuFilho=${idMenuFilho}&idPerfil=${idPerfil}&page=${page}&pageSize=${pageSize}`;
            const response = await axios.get(apiUrl);


            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("ModulosControllers.getListaMenusPorUsuario:", error.code || '', error.message);

            return res.status(500).json({
                message: 'Erro interno ao buscar menus do usuário.',
            });
        }
    }

    async getListaMenusFilhosUsuario(req, res) {
        let { idMenuFilho, idUsuario, idPerfil } = req.query;
        idPerfil = idPerfil ? idPerfil : '';
        idMenuFilho = idMenuFilho ? idMenuFilho : '';
        idUsuario = idUsuario ? idUsuario : '';
        try {
            const response = await axios.get(`${url}/api/perfilUsuario/perfilUsuarioMenuFilho.xsjs?idUsuario=${idUsuario}&idMenuFilho=${idMenuFilho}&idPerfil=${idPerfil}`)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ModulosControllers.getListaMenusFilhosUsuario:", error);
            return res.status(500).json({ error: "Erro ModulosControllers.getListaMenusFilhosUsuario" })
        }
    }

    // async getListaModulos(req, res) {
    //     let { idPerfil } = req.query;

    //     // Converte idPerfil para número ou array de números
    //     idPerfil = idPerfil ? (Array.isArray(idPerfil) ? idPerfil.map(Number) : Number(idPerfil)) : '';


    //     try {
    //         const response = await getModulos(idPerfil);
    //         return res.json(response); // Retorna
    //     } catch (error) {
    //         console.error("Unable to connect to the database:", error);
    //         throw error;
    //     }
    // }


    async getListaMenusFilhosUsuarioPermissao(req, res) {
        let { idMenuFilho, idUsuario } = req.query;

        idMenuFilho = idMenuFilho ? idMenuFilho : '';
        idUsuario = idUsuario ? idUsuario : '';
        try {
            const response = await axios.get(`${url}/api/perfilUsuario/perfilUsuarioMenuFilho.xsjs?idUsuario=${idUsuario}&idMenuFilho=${idMenuFilho}`)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ModulosControllers.getListaMenusFilhosUsuarioPermissao:", error);
            return res.status(500).json({ error: "Erro ModulosControllers.getListaMenusFilhosUsuarioPermissao" })
        }
    }

    async getListaMenusUsuario(req, res) {
        let { idMenu, idModulo, dsModulo } = req.query;

        idMenu = idMenu ? idMenu : '';
        idModulo = idModulo ? idModulo : '';
        dsModulo = dsModulo ? dsModulo : '';
        try {
            const response = await axios.get(`${url}/api/perfilUsuario/perfilUsuarioMenu.xsjs?idMenu=${idMenu}&idModulo=${idModulo}&dsModulo=${dsModulo}`)

            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ModulosControllers.getListaMenusUsuario:", error);
            return res.status(500).json({ error: "Erro ModulosControllers.getListaMenusUsuario" })
        }
    }

    async getListaSubMenusUsuario(req, res) {
        let { idSubMenus, idMenu, idPerfil, idModulo, dsModulo } = req.query;
        idSubMenus = idSubMenus ? idSubMenus : '';
        idMenu = idMenu ? idMenu : '';
        idPerfil = idPerfil ? idPerfil : '';
        idModulo = idModulo ? idModulo : '';
        dsModulo = dsModulo ? dsModulo : '';
        try {

            const response = await axios.get(`${url}/api/perfilUsuario/perfilUsuarioSubMenu.xsjs?idSubMenus=${idSubMenus}&idMenu=${idMenu}&idPerfil=${idPerfil}&idModulo=${idModulo}&dsModulo=${dsModulo}`);
            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ModulosControllers.getListaSubMenusUsuario:", error);
            return res.status(500).json({ error: "Erro ModulosControllers.getListaSubMenusUsuario" })
        }
    }

    async getListaSubMenusUsuario(req, res) {
        let { idSubMenus, idMenu, idPerfil, idModulo, dsModulo } = req.query;
        idSubMenus = idSubMenus ? idSubMenus : '';
        idMenu = idMenu ? idMenu : '';
        idPerfil = idPerfil ? idPerfil : '';
        idModulo = idModulo ? idModulo : '';
        dsModulo = dsModulo ? dsModulo : '';
        try {

            const response = await axios.get(`${url}/api/perfilUsuario/perfilUsuarioSubMenu.xsjs?idSubMenus=${idSubMenus}&idMenu=${idMenu}&idPerfil=${idPerfil}&idModulo=${idModulo}&dsModulo=${dsModulo}`);
            return res.json(response.data); // Retorna
        } catch (error) {
            console.error("Erro no ModulosControllers.getListaSubMenusUsuario:", error);
            return res.status(500).json({ error: "Erro ModulosControllers.getListaSubMenusUsuario" })
        }
    }

    async getListaModulos(req, res) {
        let { idSubMenus, idMenu, idPerfil, idModulo, dsModulo } = req.query;
        //idSubMenus = idSubMenus ? idSubMenus : '';
        //idMenu = idMenu ? idMenu : '';
        //idPerfil = idPerfil ? idPerfil : '';
        //idModulo = idModulo ? idModulo : '';
        //dsModulo = dsModulo ? dsModulo : '';
        try {

            const response = await axios.get(`${url}/api/perfilUsuario/moduloPrincipal.xsjs?`);
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ModulosControllers.getListaSubMenusUsuario:", error);
            return res.status(500).json({ error: "Erro ModulosControllers.getListaSubMenusUsuario" })
        }
    }



    async putPerfilUsuarioMenu(req, res) {
        try {
            let {
                IDUSUARIO,
                CRIAR,
                ALTERAR,
                STATIVO,
                DATAULTIMAALTERACAO,
                DATA_CRIACAO,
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
                ADMINISTRADOR,
                N4,
                N3,
                N2,
                N1,
                IDMENU,
                IDMENUFILHO,
            } = req.body

            const response = await axios.put(`${url}/api/perfilUsuario/perfilUsuarioMenu.xsjs`, {
                IDUSUARIO,
                CRIAR,
                ALTERAR,
                STATIVO,
                DATAULTIMAALTERACAO,
                DATA_CRIACAO,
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
                ADMINISTRADOR,
                N4,
                N3,
                N2,
                N1,
                IDMENU,
                IDMENUFILHO,
            });

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ModulosControllers.putPerfilUsuarioMenu: ", error);
            throw error;
        }
    }

    async putFuncionarioDepartamento(req, res) {
        try {
            let {
                ID,
                DEPARTAMENTO,
            } = req.body

            const response = await axios.put(`${url}/api/perfilUsuario/funcionario-departamento.xsjs`, [{
                ID,
                DEPARTAMENTO,
            }]);
            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ModulosControllers.getListaMenusFilhosUsuario:", error);
            return res.status(500).json({ error: "Erro ModulosControllers.getListaMenusFilhosUsuario" })
        }

    }

    async postPerfilUsuarioMenu(req, res) {
        try {
            let {
                IDUSUARIO,
                CRIAR,
                ALTERAR,
                STATIVO,
                DATAULTIMAALTERACAO,
                DATA_CRIACAO,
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
                ADMINISTRADOR,
                N4,
                N3,
                N2,
                N1,
                IDMENU,
                IDMENUFILHO,
            } = req.body


            const response = await axios.post(`${url}/api/perfilUsuario/perfilUsuarioMenu.xsjs`, {
                IDUSUARIO,
                CRIAR,
                ALTERAR,
                STATIVO,
                DATAULTIMAALTERACAO,
                DATA_CRIACAO,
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
                ADMINISTRADOR,
                N4,
                N3,
                N2,
                N1,
                IDMENU,
                IDMENUFILHO,
            });

            return res.json(response.data);
        } catch (error) {
            console.error("Erro no ModulosControllers.postPerfilUsuarioMenu:", error);
            return res.status(500).json({ error: "Erro ModulosControllers.postPerfilUsuarioMenu" })
        }
    }

    // async putPerfilPermissoes(req, res) {
    //     try {
    //         const dados = Array.isArray(req.body) ? req.body : [req.body]; 
    //         // console.log("dados", dados)
    //         const response = await updatePerfil(dados)
    //         // console.log("response", response)
    //         return res.json(response);
    //     } catch (error) {
    //         console.error("Erro no ModulosControllers. putPerfilPermissoesu: ", error);
    //         throw error;
    //     }
    // }

}

export default new ModulosControllers();