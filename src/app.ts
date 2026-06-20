import express from 'express';
import adminRoutes from './api/v1/routes/adminRoutes';
import projectRoutes from './api/v1/routes/projectRoutes';
import { HTTP_STATUS } from './constants/httpConstants';

const app = express();

app.use(express.json());
app.use('/api/v1', projectRoutes);
app.use('/api/v1', adminRoutes);

app.use((_req, res) => {
  res.status(HTTP_STATUS.NOT_FOUND).json({ message: 'Route not found' });
});

export default app;