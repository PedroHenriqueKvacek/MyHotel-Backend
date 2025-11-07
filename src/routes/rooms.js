import express from 'express';
import RoomsControllers from '../controllers/rooms.js';

const roomsRouter = express.Router();
const roomsControllers = new RoomsControllers();

// 🔹 Pega todos os quartos
roomsRouter.get('/', async (req, res) => {
    const { body, success, statusCode } = await roomsControllers.getRooms();
    res.status(statusCode).send({ body, success, statusCode });
});

// 🔹 Pega apenas quartos disponíveis
roomsRouter.get('/availables', async (req, res) => {
    const { body, success, statusCode } = await roomsControllers.getAvailableRooms();
    res.status(statusCode).send({ body, success, statusCode });
});

// 🔹 Busca filtrada (por tipo, categoria, etc)
roomsRouter.post('/search', async (req, res) => {
    const { body, success, statusCode } = await roomsControllers.searchRooms(req.body);
    res.status(statusCode).send({ body, success, statusCode });
});

// 🔹 CRUD básico
roomsRouter.post('/', async (req, res) => {
    const { body, success, statusCode } = await roomsControllers.addRoom(req.body);
    res.status(statusCode).send({ body, success, statusCode });
});

roomsRouter.put('/:id', async (req, res) => {
    const { body, success, statusCode } = await roomsControllers.updateRoom(req.params.id, req.body);
    res.status(statusCode).send({ body, success, statusCode });
});

roomsRouter.delete('/:id', async (req, res) => {
    const { body, success, statusCode } = await roomsControllers.deleteRoom(req.params.id);
    res.status(statusCode).send({ body, success, statusCode });
});

// 🔹 Essa deve vir por último
roomsRouter.get('/:id', async (req, res) => {
    const { body, success, statusCode } = await roomsControllers.getRoomById(req.params.id);
    res.status(statusCode).send({ body, success, statusCode });
});

export default roomsRouter;
