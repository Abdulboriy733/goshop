import Product from '../models/Product.js';

export const getProducts = async (req, res, next) => {
  try {
    const { category, size, color, search } = req.query;
    let query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    let products = await Product.find(query).sort({ createdAt: -1 });

    // In-memory variant filtering if size or color requested
    if (size || color) {
      products = products.filter(product => {
        return product.variants.some(v => {
          const matchSize = size ? v.size === size : true;
          const matchColor = color ? v.color.toLowerCase() === color.toLowerCase() : true;
          return matchSize && matchColor && v.stock > 0;
        });
      });
    }

    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, images, category, variants, featured } = req.body;

    if (!name || !description || !price || !category) {
      return res.status(400).json({ success: false, error: 'Please provide all required product attributes' });
    }

    if (!images || images.length === 0) {
      return res.status(400).json({ success: false, error: 'Please provide at least one image' });
    }

    const product = await Product.create({
      name,
      description,
      price,
      images,
      category,
      variants: variants || [],
      featured: featured || false,
    });

    res.status(201).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    await product.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
