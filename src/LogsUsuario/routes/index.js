import { Router } from 'express' ;
import LogsControllers from '../controllers'

const routes = new Router();

routes.post('/log-web', LogsControllers.createLogsUsuario)
routes.get('/log-web', LogsControllers.getListaLogsUsuario)

export default routes
