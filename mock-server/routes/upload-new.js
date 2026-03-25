import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// GET /api/upload-url - Get upload URL (mock)
router.get('/upload-url', (req, res) => {
  const filename = req.query.filename;
  if (!filename) {
    return res.status(400).json({ error: 'Filename required' });
  }

  const uniqueFilename = `${Date.now()}_${filename}`;
  const uploadUrl = `/api/upload/${uniqueFilename}`;
  res.json({ uploadUrl, filename: uniqueFilename });
});

// PUT /api/upload/:filename - Upload file
router.put('/upload/:filename', async (req, res) => {
  try {
    if (!req.files || !req.files.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const file = req.files.file;
    const uploadPath = path.join(__dirname, '../public/uploads', req.params.filename);
    await file.mv(uploadPath);

    res.json({
      success: true,
      filename: req.params.filename,
      uploadedPath: `/uploads/${req.params.filename}`
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

const uploadRouter = router;
export default uploadRouter;
