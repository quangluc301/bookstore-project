const express = require('express');
const {
	create,
	createAdmin,
	getMyOrders,
	cancelMyOrder,
	getAdminOrders,
	cancelAdminOrder,
	updateStatus,
	getAdminDashboard,
} = require('../controllers/orderController');
const { authenticateToken, authorizeAdmin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticateToken);
router.get('/admin/stats', authorizeAdmin, getAdminDashboard);
router.get('/admin/all', authorizeAdmin, getAdminOrders);
router.post('/admin', authorizeAdmin, createAdmin);
router.patch('/admin/:id/cancel', authorizeAdmin, cancelAdminOrder);
router.patch('/:id/cancel', cancelMyOrder);
router.post('/', create);
router.get('/', getMyOrders);
router.patch('/:id/status', authorizeAdmin, updateStatus);

module.exports = router;
