import express from 'express';
import cors from 'cors';
import authRoutes from './src/routes/authRoutes.js';
import productRoutes from './src/routes/productRoutes.js'
import orderRoutes from './src/routes/orderRoutes.js'

const app = express();
app.use(cors())
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'E-commerce running successfully',
    })
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);


export default app;