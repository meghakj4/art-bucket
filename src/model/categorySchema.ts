import { Schema, model, Document } from 'mongoose';

// Interface to define the properties of a Category document
export interface ICategory extends Document {
  name: string;
  description?: string;
}

// Mongoose schema for the Category collection
const categorySchema = new Schema<ICategory>({
  name: {
    type: String,
    required: [true, 'Category name is required.'],
    trim: true,
    unique: true,
    maxlength: [250, 'Category name cannot exceed 50 characters.'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters.'],
  },
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true,
});

// Create and export the Mongoose model
const Category = model<ICategory>('Category', categorySchema);

export default Category;
