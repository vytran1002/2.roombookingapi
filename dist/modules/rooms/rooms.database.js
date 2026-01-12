import { ObjectId } from "mongodb";
import { getDb } from "../../database/mongo.js";
export class RoomDatabase {
    col() {
        return getDb().collection("rooms");
    }
    async list() {
        return this.col().find({}).toArray();
    }
    async findById(id) {
        return this.col().findOne({
            _id: new ObjectId(id),
        });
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
//# sourceMappingURL=rooms.database.js.map