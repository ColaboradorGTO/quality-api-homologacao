import { Router } from 'express';
import ModulosControllers from '../controllers/modulos.js';


const routes = new Router();

routes.get('/menus-usuario', ModulosControllers.getListaMenusUsuario)
routes.get('/menus', ModulosControllers.getListaSubMenusUsuario)

routes.get('/menus-usuario', ModulosControllers.getListaPerfilUsuario)
routes.get('/menus-usuario-excecao', ModulosControllers.getListaMenusPorUsuario)
routes.get('/menus-filho-usuario', ModulosControllers.getListaMenusFilhosUsuario)
routes.get('/lista-menu-filho-perfil', ModulosControllers.getListaMenusFilhosUsuarioPermissao)
//routes.get('/lista-menu-usuario', ModulosControllers.getListaMenusUsuario)
//routes.get('/menus', ModulosControllers.getListaSubMenusUsuario)
routes.put('/perfil-usuario/:id', ModulosControllers.putPerfilUsuarioMenu)
routes.post('/criar-perfil-usuario', ModulosControllers.postPerfilUsuarioMenu)

export default routes;