const express = require('express');
const c = require('../controllers/dueController');
const { validateDue } = require('../middleware/validate');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/stats', c.getStats); // keep before '/:id'
router.route('/').get(c.getDues).post(validateDue(false), c.createDue);
router.route('/:id').put(validateDue(true), c.updateDue).delete(c.deleteDue);
router.patch('/:id/pay', c.markPaid);

module.exports = router;