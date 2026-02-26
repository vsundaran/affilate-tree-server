const axios = require('axios');
const cheerio = require('cheerio');

async function test() {
  const url = "https://www.amazon.in/dp/B0CNLMY58B?social_share=cm_sw_r_cso_wa_mwn_dp_N59XGVCK49TS8BJYQRRW&th=1&linkCode=sl2&tag=senthazhini03-21&linkId=8bd4b7ccac7c2d5ec4733a49d1b2deaf&ref_=as_li_ss_tl";
  try {
    const { data: html } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5'
      }
    });

    const $ = cheerio.load(html);
    console.log("Title:", $('title').text());
    console.log("meta og:image:", $('meta[property="og:image"]').attr('content'));
    // Look for common amazon image ids
    console.log("img#landingImage src:", $('#landingImage').attr('src'));
    
    const dynImg = $('#landingImage').attr('data-a-dynamic-image');
    if (dynImg) {
      const parsed = JSON.parse(dynImg);
      console.log("High-res images:", Object.keys(parsed));
    }
  } catch (err) {
    if (err.response) {
      console.log("Error status:", err.response.status);
    } else {
      console.log("Error:", err.message);
    }
  }
}
test();
