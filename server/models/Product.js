import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
  size: {
    type: String,
    required: true,
    enum: ['S', 'M', 'L', 'XL'],
  },
  color: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
    min: [0, 'Stock cannot be negative'],
    default: 0,
  }
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a product price'],
    min: [0, 'Price cannot be negative'],
  },
  images: {
    type: [String],
    required: [true, 'Please provide at least one product image'],
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: ['men', 'women', 'shoes'],
  },
  variants: [variantSchema],
  featured: {
    type: Boolean,
    default: false,
  }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
