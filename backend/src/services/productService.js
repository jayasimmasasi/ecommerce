import Product from '../models/Product.js';

export const createProduct = async (data) => {
    return await Product.create(data);
};

export const getAllProducts = async () => {
    return await Product.find();
};

export const getProductById = async (id) => {
    const product = await Product.findById(id);
    if (!product) {
        throw new Error('Product not found');
    }
    return product;
};

export const updateProduct = async (id, newdata) => {
    const product = await Product.findByIdAndUpdate(id, newdata, { new: true });
    if (!product) {
        throw new Error('Product not found');
    }
    return product;
};

export const deleteProduct = async (id) => {
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
        throw new Error('Product not found');
    }
    return product;
};