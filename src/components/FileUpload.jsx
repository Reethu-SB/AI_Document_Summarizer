import { useRef, useState } from "react";
import { Upload, File, X, CheckCircle } from "lucide-react";

export default function FileUpload({ onFileUpload, uploadedFiles, onReset }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileUpload(Array.from(files));
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (index) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    if (newFiles.length === 0) {
      onReset();
    } else {
      onFileUpload(newFiles);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-gray-900">Upload Documents</h2>
        {uploadedFiles.length > 0 && (
          <span className="text-sm text-gray-600 bg-blue-100 px-3 py-1 rounded-full">
            {uploadedFiles.length} {uploadedFiles.length === 1 ? "file" : "files"}
          </span>
        )}
      </div>

      {uploadedFiles.length === 0 ? (
        <div
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
            isDragging
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
          }`}
        >
          <Upload
            className={`w-12 h-12 mx-auto mb-4 ${
              isDragging ? "text-blue-500" : "text-gray-400"
            }`}
          />
          <p className="text-gray-700 mb-2">
            Drop your documents here or click to browse
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Supports PDF, DOCX, TXT files up to 10MB
          </p>
          <p className="text-xs text-purple-600">
            📦 Batch Processing: Upload multiple files at once
          </p>

          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileSelect}
            accept=".pdf,.doc,.docx,.txt"
            multiple
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-3">
          <div
            onClick={handleClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
              isDragging
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
            }`}
          >
            <Upload
              className={`w-8 h-8 mx-auto mb-2 ${
                isDragging ? "text-blue-500" : "text-gray-400"
              }`}
            />
            <p className="text-sm text-gray-600">
              Drop more files or click to add
            </p>
          </div>

          <div className="max-h-64 overflow-y-auto space-y-2">
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="border-2 border-green-200 bg-green-50 rounded-lg p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <File className="w-5 h-5 text-green-600" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm text-gray-900 truncate">
                          {file.name}
                        </p>
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      </div>
                      <p className="text-xs text-gray-600">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(index);
                    }}
                    className="p-1 hover:bg-red-100 rounded transition-colors ml-2"
                    title="Remove file"
                  >
                    <X className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onReset}
            className="w-full py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            Clear All Files
          </button>
        </div>
      )}
    </div>
  );
}
