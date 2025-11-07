import RoomsDataAccess from "../dataAccess/rooms.js";
import { ok, serverError } from "../helpers/httpResponse.js";

export default class roomsControllers {
    constructor() {
        this.dataAccess = new RoomsDataAccess();
    }

    

    async getRooms() {
        try {
            const rooms = await this.dataAccess.getRooms();
            return ok(rooms);
        } catch (error) {
            return serverError(error);
        }
    }

    async getAvailableRooms() {
        try {
            const rooms = await this.dataAccess.getAvailableRooms();
            return ok(rooms);
        } catch (error) {
            return serverError(error);
        }
    }

    async getRoomById(roomId) {
        try {
            const room = await this.dataAccess.getRoomById(roomId);
            return ok(room);
        } catch (error) {
            return serverError(error);
        }
    }

    async addRoom(roomData) {
        try {
            const rooms = await this.dataAccess.addRoom(roomData);
            return ok(rooms);
        } catch (error) {
            return serverError(error);
        }
    }

    async deleteRoom(roomId) {
        try {
            const rooms = await this.dataAccess.deleteRoom(roomId);
            return ok(rooms);
        } catch (error) {
            return serverError(error);
        }
    }

    async updateRoom(roomId, roomData) {
        try {
            const rooms = await this.dataAccess.updateRoom(roomId, roomData);
            return ok(rooms);
        } catch (error) {
            return serverError(error);
        }
    }

    // 🔹 Método final de busca de quartos
    async searchRooms(filter) {
        try {
            const { roomType } = filter;

            // Pega todos os quartos do banco (disponíveis ou não)
            const rooms = await this.dataAccess.getRooms();

            // Filtra pelo tipo de quarto, ignorando maiúsculas/minúsculas
            const filtered = rooms.filter(room =>
                roomType
                    ? room.category.toLowerCase() === roomType.toLowerCase()
                    : true
            );

            // Retorna apenas os campos necessários para o frontend
            const result = filtered.map(room => ({
                id: room._id,      // ID para navegação no RoomDetail
                name: room.name,
                category: room.category,
                price: room.price,
                available: room.available,
                img: room.img || "/imgs/quarto1.png",
                description: room.description,
            }));

            return ok(result);
        } catch (error) {
            return serverError(error);
        }
    }
}
