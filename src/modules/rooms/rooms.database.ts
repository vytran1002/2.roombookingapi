import { ObjectId } from "mongodb";
import { getDb } from "../../database/mongo.js";
import type { RoomDoc } from "./rooms.model.js";

export type RoomEntity = RoomDoc & { _id: ObjectId };

export class RoomDatabase {
  private col() {
    return getDb().collection<RoomDoc>("rooms");
  }

  async list(): Promise<RoomEntity[]> {
    return this.col().find({}).toArray() as Promise<RoomEntity[]>;
  }

  async findById(id: string): Promise<RoomEntity | null> {
    return this.col().findOne({
      _id: new ObjectId(id),
    }) as Promise<RoomEntity | null>;
  }

  async create(doc: RoomDoc): Promise<RoomEntity> {
    const res = await this.col().insertOne(doc);
    return { ...doc, _id: res.insertedId };
  }

  async updateById(
    id: string,
    set: Partial<RoomDoc>
  ): Promise<RoomEntity | null> {
    return this.col().findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: set },
      { returnDocument: "after" }
    ) as Promise<RoomEntity | null>;
  }

  async deleteById(id: string): Promise<boolean> {
    const res = await this.col().deleteOne({ _id: new ObjectId(id) });
    return res.deletedCount > 0;
  }
}