const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const CAD_FILES_DIR = path.join(__dirname, '..', 'cad_files');

app.use(cors());
app.use(express.json());

// Serve static files from the cad_files directory
app.use('/files', express.static(CAD_FILES_DIR));

// Endpoint to list files
app.get('/api/files', (req, res) => {
  fs.readdir(CAD_FILES_DIR, (err, files) => {
    if (err) {
      console.error('Error reading directory:', err);
      return res.status(500).json({ error: 'Failed to list files' });
    }
    // Filter for STL files only (case insensitive)
    const stlFiles = files.filter(file => file.toLowerCase().endsWith('.stl'));
    res.json(stlFiles);
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Watching for CAD files in: ${CAD_FILES_DIR}`);
});
