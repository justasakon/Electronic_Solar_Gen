import React, { useState, useRef } from 'react';
import './FileUplaodComponents.css';

const FileUploadComponent = () => {
  const [fileData, setFileData] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 5000000) { // 5MB limit
      setError('File size must be less than 5MB');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    setError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      setFileData(e.target.result);
      console.log('File uploaded successfully');
    };
    reader.onerror = () => {
      setError('Error reading file');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload({ target: { files: [file] } });
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="file-upload-container">
      <h2>File Upload Demo</h2>
      <div 
        className="upload-section"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="upload-box" onClick={triggerFileInput}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
          <p>Click to upload or drag and drop</p>
          <p className="file-type-hint">Supported files: Images (PNG, JPG, JPEG, GIF)</p>
        </div>
        {error && <p className="error-message">{error}</p>}
      </div>
      {fileData && (
        <div className="preview-section">
          <h3>Uploaded File Preview:</h3>
          <img src={fileData} alt="Uploaded preview" className="preview-image" />
        </div>
      )}
    </div>
  );
};

export default FileUploadComponent;