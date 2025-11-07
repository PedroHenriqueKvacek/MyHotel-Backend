import fs from "fs"
import path from "path"
import { Mongo } from "../database/mongo.js"
import { ObjectId } from "mongodb"

const collectionName = 'rooms'
const roomsFilePath = path.resolve("roomsData.json");

export const getAllRooms = () => {
    try {
        const data = fs.readFileSync(roomsFilePath, "utf8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Erro ao ler roomsData.json:", error);
        return [];
    }
};



export default class RoomsDataAccess {
    async getRooms() {
        const result = await Mongo.db
            .collection(collectionName)
            .find({})
            .toArray()
        return result
    }

    async getAvailableRooms() {
        const result = await Mongo.db
            .collection(collectionName)
            .find({ available: true })
            .toArray()
        return result
    }

    async getRoomById(roomId) {
        try {
            if (!ObjectId.isValid(roomId)) {
                throw new Error("ID inválido")
            }

            const room = await Mongo.db
                .collection(collectionName)
                .findOne({ _id: new ObjectId(roomId) })

            return room
        } catch (error) {
            throw new Error("Erro ao buscar quarto por ID: " + error.message)
        }
    }

    async addRoom(roomData) {
        const result = await Mongo.db
            .collection(collectionName)
            .insertOne(roomData)
        return result
    }

    async deleteRoom(roomId) {
        const result = await Mongo.db
            .collection(collectionName)
            .findOneAndDelete({ _id: new ObjectId(roomId) })
        return result
    }

    async updateRoom(roomId, roomData) {
        const result = await Mongo.db
            .collection(collectionName)
            .updateOne(
                { _id: new ObjectId(roomId) },
                { $set: roomData }
            )
        return result
    }
}
