import { ObjectId } from "mongodb";
import { getDb } from "../../database/mongo.js";
export class ReservationDatabase {
    col() {
        return getDb().collection("reservations");
    }
    async list(filter) {
        const query = {};
        if (filter.roomId) {
            query.roomId = filter.roomId;
        }
        if (filter.from || filter.to) {
            query.start = {};
            if (filter.from)
                query.start.$gte = filter.from;
            if (filter.to)
                query.start.$lte = filter.to;
        }
        return this.col().find(query).toArray();
    }
    async findById(id) {
        return this.col().findOne({
            _id: new ObjectId(id),
        });
    }
    async findOverlapping(roomId, start, end, excludeId) {
        const query = {
            roomId,
            $or: [
                { start: { $lt: end, $gte: start } },
                { end: { $gt: start, $lte: end } },
                { start: { $lte: start }, end: { $gte: end } },
            ],
        };
        if (excludeId) {
            query._id = { $ne: new ObjectId(excludeId) };
        }
        return this.col().find(query).toArray();
    }
    async create(doc) {
        const res = await this.col().insertOne(doc);
        return { ...doc, _id: res.insertedId };
    }
    async updateById(id, set) {
        return this.col().findOneAndUpdate({ _id: new ObjectId(id) }, { $set: set }, { returnDocument: "after" });
    }
    async deleteById(id) {
        const res = await this.col().deleteOne({ _id: new ObjectId(id) });
        return res.deletedCount > 0;
    }
}
//# sourceMappingURL=reservations.database.js.map