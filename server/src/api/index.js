import { Router } from 'express';
import headAdminRouter from './head-admin/routes.js';
import adminRouter from './admin/routes.js';
import managerRouter from './manager/routes.js';

const router = Router();

router.use('/head-admin', headAdminRouter);
router.use('/admin', adminRouter);
router.use('/manager', managerRouter);

export default router;
