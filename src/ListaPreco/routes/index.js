import { Router } from 'express' ;
import ListaPrecoControllers from '.././controllers'

const routes = new Router();

routes.get('/lista-de-preco', ListaPrecoControllers.getListaPrecoPorMarca)
routes.put('/lista-de-preco/:id', ListaPrecoControllers.putListasDePrecos)
routes.post('/criar-lista-de-preco', ListaPrecoControllers.postListasDePrecos)

export default routes
