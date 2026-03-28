const express = require('express');
const router = express.Router();
const { getParts, getPartById, getCategories } = require('../controllers/partsController');

// GET /api/parts             - list all parts (with pagination & filters)
// GET /api/parts/categories  - list all categories
// GET /api/parts/:id         - single part detail

router.get('/categories', getCategories);
router.get('/', getParts);
router.get('/:id', getPartById);

module.exports = router;
