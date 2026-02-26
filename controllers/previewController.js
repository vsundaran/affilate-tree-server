const { getPreviewData } = require('../services/previewService');

const getLinkPreview = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: 'URL is required',
        error: {
          field: 'url',
          reason: 'URL is required to generate a preview'
        }
      });
    }

    const previewData = await getPreviewData(url);

    res.status(200).json({
      success: true,
      message: 'Preview generated successfully',
      data: previewData,
      error: null
    });

  } catch (error) {
    console.error('Error fetching link preview:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch link preview',
      error: {
        field: 'url',
        reason: error.message
      }
    });
  }
};

module.exports = {
  getLinkPreview
};
