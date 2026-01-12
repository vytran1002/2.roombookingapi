import { ObjectId } from "mongodb";
import { getDb } from "../../database/mongo.js";
import type { ReservationDoc } from "./reservations.model.js";

export type ReservationEntity = ReservationDoc & { _id: ObjectId };

export class ReservationDatabase {
  private col() {
    return getDb().collection<ReservationDoc>("reservations");
  }

  async list(filter: {
    roomId?: string;
    from?: Date;
    to?: Date;
  }): Promise<ReservationEntity[]> {
    const query: any = {};
    if (filter.roomId) {
      query.roomId = filter.roomId;
    }
    if (filter.from || filter.to) {
      query.start = {};
      if (filter.from) query.start.$gte = filter.from;
      if (filter.to) query.start.$lte = filter.to;
    }
    return this.col().find(query).toArray() as Promise<ReservationEntity[]>;
  }

  async findById(id: string): Promise<ReservationEntity | null> {
    return this.col().findOne({
      _id: new ObjectId(id),
    }) as Promise<ReservationEntity | null>;
  }

  async findOverlapping(
    roomId: string,
    start: Date,
    end: Date,
    excludeId?: string
  ): Promise<ReservationEntity[]> {
    const query: any = {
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
    return this.col().find(query).toArray() as Promise<ReservationEntity[]>;
  }

  async create(doc: ReservationDoc): Promise<ReservationEntity> {
    const res = await this.col().insertOne(doc);
    return { ...doc, _id: res.insertedId };
  }

  async updateById(
    id: string,
    set: Partial<ReservationDoc>
  ): Promise<ReservationEntity | null> {
    return this.col().findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: set },
      { returnDocument: "after" }
    ) as Promise<ReservationEntity | null>;
  }

  async deleteById(id: string): Promise<boolean> {
    const res = await this.col().deleteOne({ _id: new ObjectId(id) });
    return res.deletedCount > 0;
  }
}