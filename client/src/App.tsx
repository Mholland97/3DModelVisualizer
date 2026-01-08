import { useState, useEffect } from 'react';
import axios from 'axios';
import Scene from './components/Scene';
import './App.css';

function App() {
  const [files, setFiles] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/files');
      setFiles(response.data);
    } catch (error) {
      console.error('Error fetching files:', error);
    }
  };

  const handleFileSelect = (file: string) => {
    // The server serves static files at /files/{filename}
    // We need to pass the full URL to the loader
    setSelectedFile(`http://localhost:3001/files/${file}`);
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>CAD Files</h2>
        <ul className="file-list">
          {files.map((file) => (
            <li
              key={file}
              className={`file-item ${selectedFile && selectedFile.includes(file) ? 'selected' : ''}`}
              onClick={() => handleFileSelect(file)}
            >
              {file}
            </li>
          ))}
          {files.length === 0 && <li style={{ padding: '1rem' }}>No STL files found in cad_files folder.</li>}
        </ul>
      </div>
      <div className="main-content">
        <Scene fileUrl={selectedFile} />
      </div>
    </div>
  );
}

export default App;
