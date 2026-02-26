const Product = require('../models/Product');
const ogs = require('open-graph-scraper');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Products fetched successfully',
      data: products
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Add a product
// @route   POST /api/products
// @access  Private
const addProduct = async (req, res) => {
  try {
    const { title, url, description } = req.body;
    
    // Express-validator can handle the validation at route level, 
    // but doing some basic checks here too.
    if(!title || !url) {
        return res.status(400).json({ success: false, message: 'Please provide title and url' });
    }

    let imageUrl = '';
    try {
      const options = { url };
      const { result } = await ogs(options);
      if (result && result.ogImage && result.ogImage.length > 0) {
        imageUrl = result.ogImage[0].url;
      }
    } catch (scrapeError) {
      console.warn('Could not scrape open graph image for URL:', url, scrapeError.message);
      // Proceed without image
    }

    const product = await Product.create({
      title,
      url,
      description,
      image: imageUrl || undefined
    });

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      data: product
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getProducts,
  addProduct,
  deleteProduct
};
