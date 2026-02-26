require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const ogs = require('open-graph-scraper');

async function testAddProduct() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/affiliate-linktree');
  
  const url = 'https://www.apple.com';
  let imageUrl = '';
  try {
    const { result } = await ogs({ url });
    if (result && result.ogImage && result.ogImage.length > 0) {
      imageUrl = result.ogImage[0].url;
    }
  } catch(e) {
    console.log(e);
  }

  const p = await Product.create({
    title: 'Apple Official',
    url: url,
    description: 'Test product from Apple',
    image: imageUrl
  });
  console.log('Created test product:', p);
  process.exit();
}

testAddProduct();
