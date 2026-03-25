/**
 * Mock Server for StamPaper MVP
 * PRODUCTION: Replace with real backend (Node.js + Database)
 */

import express from 'express';
import cors from 'cors';
import fileUpload from 'express-fileupload';
import authRoutes from './routes/auth.js';
import vendorRoutes from './routes/vendors.js';
import orderRoutes from './routes/orders.js';
import kycRoutes from './routes/kyc.js';
import analyticsRoutes from './routes/analytics.js';
import uploadRoutes from './routes/upload-new.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(fileUpload({
  limits: { fileSize: 5 * 1024 * 1024 },
  createParentPath: true
}));

// Serve uploads
app.use('/uploads', express.static('public/uploads'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/kyc', kycRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api', uploadRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 Mock server running on http://localhost:${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/api/health`);
});