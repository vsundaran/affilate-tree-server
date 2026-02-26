const express = require('express');
const router = express.Router();
const { getLinkPreview } = require('../controllers/previewController');

router.post('/', getLinkPreview);

module.exports = router;
