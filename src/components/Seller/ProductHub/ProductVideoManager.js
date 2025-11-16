import React, { useState } from 'react';
import { Upload, Video, Download, AlertCircle } from 'lucide-react';
import './ProductVideoManager.css';

const ProductVideoManager = () => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setError('Please upload a valid video file');
      return;
    }

    setUploading(true);
    setError('');

    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUploadedFiles(prev => [...prev, {
        id: Date.now(),
        name: file.name,
        size: file.size,
        uploadDate: new Date().toLocaleDateString()
      }]);
    } catch (err) {
      setError('Failed to upload video. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = (fileName) => {
    console.log(`Downloading ${fileName}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-8">Product Video Management</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Download Section */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="bg-green-100 rounded-full w-8 h-8 flex items-center justify-center mr-2">1</span>
            Download Format
          </h2>
          <button 
            onClick={() => handleDownload('format_template.xlsx')}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            <Download className="w-5 h-5" />
            Download Format
          </button>
        </div>

        {/* Upload Section */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="bg-green-100 rounded-full w-8 h-8 flex items-center justify-center mr-2">2</span>
            Upload File
          </h2>
          <div className="space-y-4">
            <label className="block">
              <span className="sr-only">Choose video file</span>
              <input
                type="file"
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100
                  cursor-pointer"
                accept="video/*"
                onChange={handleFileUpload}
                disabled={uploading}
              />
            </label>
            <button 
              disabled={uploading}
              className={`flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors ${
                uploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Upload className="w-5 h-5" />
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        </div>
      </div>

      {/* Simple Error Alert */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center">
          <AlertCircle className="w-5 h-5 mr-2" />
          <span>{error}</span>
        </div>
      )}

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Uploaded Videos</h3>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="divide-y">
              {uploadedFiles.map(file => (
                <div key={file.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <Video className="w-6 h-6 text-blue-500" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-gray-500">Uploaded on {file.uploadDate}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(file.name)}
                    className="text-blue-500 hover:text-blue-600"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductVideoManager;