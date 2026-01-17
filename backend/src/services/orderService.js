import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (userId, orderData) => {
    const { products } = orderData;
    
    const productList = await Product.find({ _id: { $in: products } });

    const totalAmount = productList.reduce((sum, product) => sum + product.price, 0);

    return await Order.create({
        user: userId,
        products,
        totalAmount
    });
};

export const getMyOrders = async (userId) => {
    return await Order.find({ user: userId }).populate('products');
};

export const getAllOrders = async () => {
    return await Order.find().populate('user', 'name email').populate('products');
};

export const updateOrderStatus = async (orderId, status) => {
    const order = Order.findByIdAndUpdate(orderId, { status }, { new: true });
    if (!order) {
        throw new Error('Order not found');
    }
    return order;
};