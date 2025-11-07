import { Mongo } from "../database/mongo.js"
import { ObjectId } from "mongodb"

const collectionName = 'orders'

export default class OrdersDataAccess {
    async getOrders() {
        const result = await Mongo.db
            .collection(collectionName)
            .aggregate([
                {
                    $lookup: {
                        from: 'orderItems',
                        localField: '_id',
                        foreignField: 'orderId',
                        as: 'orderItems'
                    }
                },

                {
                    $lookup: {
                        from: 'users',
                        localField: 'userId',
                        foreignField: '_id',
                        as: 'userDetails'
                    }
                },

                {
                    $project: {
                        'userDetails.password': 0,
                        'userDetails.salt': 0
                    }
                },

                {
                    $unwind: '$orderItems'
                },

                {
                    $lookup: {
                        from: 'rooms',
                        localField: 'orderItems.roomId',
                        foreignField: '_id',
                        as: 'orderItems.itemDetails'
                    }
                },

                {
                    $group: {
                        _id: '$_id',
                        userDetails: { $first: '$userDetails' },
                        orderItems: { $push: '$orderItems' },
                        pickupStatus: { $first: '$pickupStatus' },
                        pickupTime: { $first: '$pickupTime' },
                        checkIn: { $first: '$checkIn' },
                        checkOut: { $first: '$checkOut' },
                        guests: { $first: '$guests' },

                    }
                }
            ])
            .toArray()

        return result
    }

    async getOrdersByUserId(userId) {
        const result = await Mongo.db
            .collection(collectionName)
            .aggregate([
                {
                    $match: { userId: new ObjectId(userId) }
                },

                {
                    $lookup: {
                        from: 'orderItems',
                        localField: '_id',
                        foreignField: 'orderId',
                        as: 'orderItems'
                    }
                },

                {
                    $lookup: {
                        from: 'users',
                        localField: 'userId',
                        foreignField: '_id',
                        as: 'userDetails'
                    }
                },

                {
                    $project: {
                        'userDetails.password': 0,
                        'userDetails.salt': 0
                    }
                },

                {
                    $unwind: '$orderItems'
                },

                {
                    $lookup: {
                        from: 'rooms',
                        localField: 'orderItems.roomId',
                        foreignField: '_id',
                        as: 'orderItems.itemDetails'
                    }
                },

                {
                    $group: {
                        _id: '$_id',
                        userDetails: { $first: '$userDetails' },
                        orderItems: { $push: '$orderItems' },
                        pickupStatus: { $first: '$pickupStatus' },
                        pickupTime: { $first: '$pickupTime' },
                        checkIn: { $first: '$checkIn' },
                        checkOut: { $first: '$checkOut' },
                        guests: { $first: '$guests' },
                    }
                }
            ])
            .toArray()

        return result
    }

    async addOrder(orderData) {
        const { items, checkIn, checkOut, guests, ...orderDataRest } = orderData

        orderDataRest.createdAt = new Date()
        orderDataRest.pickupStatus = 'Pending'
        orderDataRest.userId = new ObjectId(orderDataRest.userId)
        // Adiciona as datas de check-in e check-out
        orderDataRest.checkIn = checkIn
        orderDataRest.checkOut = checkOut
        // Adiciona quantidade de adultos e crianças
        orderDataRest.guests = {
            adults: orderData.guests?.adults || 0,
            children: orderData.guests?.children || 0
        }

        const newOrder = await Mongo.db
            .collection(collectionName)
            .insertOne(orderDataRest)

        if (!newOrder.insertedId) {
            throw new Error('Order cannot be inserted')
        }

        items.map((item) => {
            item.roomId = new ObjectId(item.roomId)
            item.orderId = new ObjectId(newOrder.insertedId)
        })

        const result = await Mongo.db
            .collection('orderItems')
            .insertMany(items)

        return result
    }

    async deleteOrder(orderId) {
        const itemsToDelete = await Mongo.db
            .collection('orderItems')
            .deleteMany({ orderId: new ObjectId(orderId) })

        const orderToDelete = await Mongo.db
            .collection(collectionName)
            .findOneAndDelete({ _id: new ObjectId(orderId) })

        const result = {
            itemsToDelete,
            orderToDelete
        }

        return result
    }

    async updateOrder(orderId, orderData) {
        const result = await Mongo.db
            .collection(collectionName)
            .findOneAndUpdate(
                { _id: new ObjectId(orderId) },
                { $set: orderData }
            )

        return result
    }
}