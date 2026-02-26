const axios = require('axios');
const cheerio = require('cheerio');

async function test() {
  const url = "https://www.amazon.in/dp/B0CNLMY58B?social_share=cm_sw_r_cso_wa_mwn_dp_N59XGVCK49TS8BJYQRRW&th=1&linkCode=sl2&tag=senthazhini03-21&linkId=8bd4b7ccac7c2d5ec4733a49d1b2deaf&ref_=as_li_ss_tl";
  const { data: html } = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
    }
  });
  
  const $ = cheerio.load(html);
  console.log("meta og:image:", $('meta[property="og:image"]').attr('content'));
  console.log("meta twitter:image:", $('meta[name="twitter:image"]').attr('content'));
  console.log("meta image:", $('meta[name="image"]').attr('content'));
  console.log("img#landingImage src:", $('#landingImage').attr('src'));
  console.log("img#imgBlkFront src:", $('#imgBlkFront').attr('src'));
  console.log("img.a-dynamic-image src:", $('img.a-dynamic-image').first().attr('src'));
  
  const dynImg = $('#landingImage').attr('data-a-dynamic-image');
  if (dynImg) {
    try {
      const parsed = JSON.parse(dynImg);
      console.log("dynImg keys:", Object.keys(parsed));
    } catch(e){}
  }
}
test().catch(console.error);
