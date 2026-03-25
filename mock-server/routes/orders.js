
import express from 'express';
import { readData, writeData } from '../utils/dataStore.js';

const router = express.Router();

// POST /api/orders - Create new order
router.post('/', async (req, res) => {
  try {
    const orders = await readData('orders');
    
    const newOrder = {
      id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...req.body,
      status: 'created',
      createdAt: new Date().toISOString(),
      timeline: [
        { status: 'created', timestamp: new Date().toISOString() }
      ]
    };

    orders.push(newOrder);
    await writeData('orders', orders);

    res.status(201).json({
      orderId: newOrder.id,
      status: 'created',
      amount: newOrder.totalAmount,
      createdAt: newOrder.createdAt
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// GET /api/orders - List orders
router.get('/', async (req, res) => {
  try {
    const { customerId, vendorId, status } = req.query;
    let orders = await readData('orders');

    if (customerId) {
      orders = orders.filter(o => o.customerId === customerId);
    }
    if (vendorId) {
      orders = orders.filter(o => o.vendorId === vendorId);
    }
    if (status) {
      orders = orders.filter(o => o.status === status);
    }

    res.json({ orders, total: orders.length });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// GET /api/orders/:id - Get order details
router.get('/:id', async (req, res) => {
  try {
    const orders = await readData('orders');
    const order = orders.find(o => o.id === req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// PATCH /api/orders/:id/status - Update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    let orders = await readData('orders');
    const orderIndex = orders.findIndex(o => o.id === req.params.id);

    if (orderIndex === -1) {
      return res.status(404).json({ error: 'Order not found' });
    }

    orders[orderIndex].status = status;
    orders[orderIndex].timeline.push({
      status,
      timestamp: new Date().toISOString()
    });

    await writeData('orders', orders);

    res.json({ order: orders[orderIndex] });
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ error: 'Failed to update order' });
  }
});

export default router;