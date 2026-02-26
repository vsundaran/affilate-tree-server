const axios = require('axios');
const cheerio = require('cheerio');

// In-memory cache for preview data
const previewCache = new Map();
const CACHE_TTL = 1000 * 60 * 60 * 24; // 24 hours

const getPreviewData = async (url) => {
  // Check cache first
  if (previewCache.has(url)) {
    const cached = previewCache.get(url);
    if (Date.now() - cached.timestamp < CACHE_TTL) {
      return cached.data;
    }
    // Expired
    previewCache.delete(url);
  }

  // Fetch the HTML from the given URL with a specific User-Agent to avoid being blocked by some sites
  const response = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5'
    },
    maxRedirects: 5,
    timeout: 10000
  });

  const html = response.data;
  const $ = cheerio.load(html);

  // Helper to extract content from different possible meta tags
  const getMetaTag = (names) => {
    for (let name of names) {
      const content = $(`meta[property="${name}"], meta[name="${name}"]`).attr('content');
      if (content) return content;
    }
    return null;
  };

  const title = getMetaTag(['og:title', 'twitter:title']) || $('title').text() || '';
  const description = getMetaTag(['og:description', 'twitter:description', 'description']) || '';
  let image = getMetaTag(['og:image', 'twitter:image', 'image']) || 
              $('link[rel="image_src"]').attr('href') ||
              $('#landingImage').attr('src') ||
              $('#imgBlkFront').attr('src') ||
              $('.a-dynamic-image').attr('src') ||
              $('#main-image').attr('src') ||
              '';
              
  // Fallback for Amazon's dynamic image data attribute
  if (!image) {
    const dynImgData = $('#landingImage').attr('data-a-dynamic-image') || $('#imgBlkFront').attr('data-a-dynamic-image');
    if (dynImgData) {
      try {
        const parsed = JSON.parse(dynImgData);
        image = Object.keys(parsed)[0] || ''; // Grab the first available image URL
      } catch (e) {
        // Ignore JSON parse error
      }
    }
  }

  // Generic fallback if no specific image ID is found, find the first large image
  if (!image) {
     const metaImg = $('meta[itemprop="image"]').attr('content');
     if (metaImg) image = metaImg;
  }
  // Resolve relative image URLs if necessary
  if (image && !image.startsWith('http')) {
      try {
          const baseUrl = new URL(url);
          image = new URL(image, baseUrl.origin).toString();
      } catch (e) {
          // Ignore invalid URL
      }
  }

  // response.request.res.responseUrl gives the final URL after redirects in axios
  const finalUrl = getMetaTag(['og:url']) || (response.request && response.request.res ? response.request.res.responseUrl : null) || url;

  const data = {
    title: title.trim(),
    description: description.trim(),
    image: image.trim(),
    url: finalUrl
  };

  // Save to cache
  previewCache.set(url, { timestamp: Date.now(), data });
  
  return data;
};

module.exports = {
  getPreviewData
};
