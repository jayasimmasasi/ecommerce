import {createOrder, getMyOrders, getAllOrders, updateOrderStatus} from '../services/orderService.js';

export const create = async (req, res) => {
    try {
        const order = await createOrder(req.user, req.body);
        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMy = async (req, res) => {
    try {
        const orders = await getMyOrders(req.user);
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAll = async (req, res) => {
    try {
        const orders = await getAllOrders();
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateStatus = async (req, res) => {
    try {
        const order = await updateOrderStatus(req.params.id, req.body.status);
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};