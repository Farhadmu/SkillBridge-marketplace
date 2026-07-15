import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  deliveryTime: string;
  experienceLevel: string;
  skills: string[];
  image: string;
  images: string[];
  portfolio?: string;
  rating: number;
  freelancerId: mongoose.Types.ObjectId;
  createdAt: Date;
}

const serviceSchema = new Schema<IService>({
  title: { type: String, required: true },
  category: { type: String, required: true },
  shortDescription: { type: String, required: true },
  fullDescription: { type: String, required: true },
  price: { type: Number, required: true },
  deliveryTime: { type: String, required: true },
  experienceLevel: { type: String, required: true },
  skills: [{ type: String }],
  image: { type: String, required: true },
  images: [{ type: String }],
  portfolio: { type: String },
  rating: { type: Number, default: 4.8 },
  freelancerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IService>('Service', serviceSchema);
