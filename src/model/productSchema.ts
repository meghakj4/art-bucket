
import { Schema, model, Document, Types } from 'mongoose';

// Interface to define the properties of a Product document
export interface IProduct extends Document {
  name: string;
  description?: string;
  price: number;
  category: Types.ObjectId;
}

// Mongoose schema for the Product collection
const productSchema = new Schema<IProduct>({
  name: {
    type: String,
    required: [true, 'Product name is required.'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters.'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters.'],
  },
  price: {
    type: Number,
    required: [true, 'Product price is required.'],
    min: [0, 'Price cannot be negative.'],
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Product category is required.'],
  },
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true,
});

// Create and export the Mongoose model
const Product = model<IProduct>('Product', productSchema);

export default Product;
