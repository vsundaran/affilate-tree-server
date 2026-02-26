const express = require('express');
const { getProducts, addProduct, deleteProduct } = require('../controllers/productController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(protect, addProduct);

router.route('/:id')
  .delete(protect, deleteProduct);

module.exports = router;
