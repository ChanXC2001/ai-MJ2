// src/components/BOMChecker.js
import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react';

const BOMChecker = ({ theme = 'light' }) => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [checkResults, setCheckResults] = useState([]);
  const fileInputRef = useRef(null);

  // 处理拖拽事件
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // 处理文件放置
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = [...e.dataTransfer.files];
    handleFiles(files);
  };

  // 处理文件选择
  const handleFileSelect = (e) => {
    const files = [...e.target.files];
    handleFiles(files);
  };

  // 处理文件上传
  const handleFiles = (files) => {
    const validFiles = files.filter((file) => {
      const validTypes = ['.xlsx', '.xls', '.csv'];
      const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
      const isValidType = validTypes.includes(fileExtension);
      const isValidSize = file.size <= 200 * 1024 * 1024; // 200MB

      return isValidType && isValidSize;
    });

    const newFiles = validFiles.map((file) => ({
      id: Date.now() + Math.random(),
      file: file,
      name: file.name,
      size: file.size,
      status: 'uploaded',
      progress: 100,
    }));

    setUploadedFiles((prev) => [...prev, ...newFiles]);
  };

  // 移除文件
  const removeFile = (fileId) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
    setCheckResults((prev) => prev.filter((r) => r.fileId !== fileId));
  };

  // 模拟BOM检核
  const checkBOM = async (fileItem) => {
    // 模拟检核过程
    setCheckResults((prev) => [
      ...prev,
      {
        fileId: fileItem.id,
        fileName: fileItem.name,
        status: 'checking',
        results: null,
      },
    ]);

    // 模拟异步检核
    setTimeout(() => {
      const mockResults = {
        totalItems: Math.floor(Math.random() * 100) + 50,
        validItems: Math.floor(Math.random() * 80) + 40,
        errorItems: Math.floor(Math.random() * 10),
        warningItems: Math.floor(Math.random() * 15),
        errors: [
          { row: 5, field: '物料编码', message: '编码格式不正确' },
          { row: 12, field: '数量', message: '数量不能为负数' },
          { row: 18, field: '单位', message: '单位信息缺失' },
        ].slice(0, Math.floor(Math.random() * 3) + 1),
      };

      setCheckResults((prev) =>
        prev.map((result) =>
          result.fileId === fileItem.id
            ? { ...result, status: 'completed', results: mockResults }
            : result
        )
      );
    }, 2000);
  };

  // 格式化文件大小
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4">
      <div className="max-w-4xl mx-auto">
        <h3
          className={`text-lg font-semibold mb-6 ${
            theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
          }`}
        >
          上传文件 (xlsx/csv)
        </h3>

        {/* 文件上传区域 */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 mb-6 transition-colors ${
            dragActive
              ? 'border-blue-400 bg-blue-50'
              : theme === 'dark'
              ? 'border-gray-600 bg-gray-800 hover:border-gray-500'
              : 'border-gray-300 bg-gray-50 hover:border-gray-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="text-center">
            <Upload
              className={`h-12 w-12 mx-auto mb-4 ${
                theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
              }`}
            />
            <p
              className={`text-lg mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Drag and drop file here
            </p>
            <p
              className={`text-sm mb-4 ${
                theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
              }`}
            >
              Limit 200MB per file
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Browse files
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".xlsx,.xls,.csv"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </div>

        {/* 已上传文件列表 */}
        {uploadedFiles.length > 0 && (
          <div className="mb-6">
            <h4
              className={`text-md font-medium mb-4 ${
                theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
              }`}
            >
              已上传文件
            </h4>
            <div className="space-y-3">
              {uploadedFiles.map((fileItem) => (
                <div
                  key={fileItem.id}
                  className={`border rounded-lg p-4 ${
                    theme === 'dark'
                      ? 'bg-gray-800 border-gray-700'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-8 w-8 text-blue-600" />
                      <div>
                        <p
                          className={`font-medium ${
                            theme === 'dark' ? 'text-gray-200' : 'text-gray-900'
                          }`}
                        >
                          {fileItem.name}
                        </p>
                        <p
                          className={`text-sm ${
                            theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                          }`}
                        >
                          {formatFileSize(fileItem.size)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => checkBOM(fileItem)}
                        className="px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                        disabled={checkResults.some(
                          (r) =>
                            r.fileId === fileItem.id && r.status === 'checking'
                        )}
                      >
                        {checkResults.some(
                          (r) =>
                            r.fileId === fileItem.id && r.status === 'checking'
                        )
                          ? '检核中...'
                          : 'BOM检核'}
                      </button>
                      <button
                        onClick={() => removeFile(fileItem.id)}
                        className={`p-2 transition-colors ${
                          theme === 'dark'
                            ? 'text-gray-500 hover:text-red-400'
                            : 'text-gray-400 hover:text-red-600'
                        }`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 检核结果 */}
        {checkResults.length > 0 && (
          <div className="mb-6">
            <h4
              className={`text-md font-medium mb-4 ${
                theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
              }`}
            >
              检核结果
            </h4>
            <div className="space-y-4">
              {checkResults.map((result) => (
                <div
                  key={result.fileId}
                  className={`border rounded-lg p-4 ${
                    theme === 'dark'
                      ? 'bg-gray-800 border-gray-700'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h5
                      className={`font-medium ${
                        theme === 'dark' ? 'text-gray-200' : 'text-gray-900'
                      }`}
                    >
                      {result.fileName}
                    </h5>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        result.status === 'checking'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {result.status === 'checking' ? '检核中' : '检核完成'}
                    </span>
                  </div>

                  {result.status === 'checking' && (
                    <div
                      className={`flex items-center space-x-2 text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                      <span>正在分析BOM文件...</span>
                    </div>
                  )}

                  {result.status === 'completed' && result.results && (
                    <div>
                      <div className="grid grid-cols-4 gap-4 mb-4">
                        <div
                          className={`text-center p-3 rounded ${
                            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'
                          }`}
                        >
                          <p
                            className={`text-sm ${
                              theme === 'dark'
                                ? 'text-gray-400'
                                : 'text-gray-600'
                            }`}
                          >
                            总条目
                          </p>
                          <p
                            className={`text-lg font-semibold ${
                              theme === 'dark'
                                ? 'text-gray-200'
                                : 'text-gray-900'
                            }`}
                          >
                            {result.results.totalItems}
                          </p>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded">
                          <p className="text-sm text-gray-600">有效条目</p>
                          <p className="text-lg font-semibold text-green-600">
                            {result.results.validItems}
                          </p>
                        </div>
                        <div className="text-center p-3 bg-red-50 rounded">
                          <p className="text-sm text-gray-600">错误条目</p>
                          <p className="text-lg font-semibold text-red-600">
                            {result.results.errorItems}
                          </p>
                        </div>
                        <div className="text-center p-3 bg-yellow-50 rounded">
                          <p className="text-sm text-gray-600">警告条目</p>
                          <p className="text-lg font-semibold text-yellow-600">
                            {result.results.warningItems}
                          </p>
                        </div>
                      </div>

                      {result.results.errors.length > 0 && (
                        <div>
                          <h6
                            className={`font-medium mb-2 ${
                              theme === 'dark'
                                ? 'text-gray-200'
                                : 'text-gray-900'
                            }`}
                          >
                            错误详情
                          </h6>
                          <div className="space-y-2">
                            {result.results.errors.map((error, index) => (
                              <div
                                key={index}
                                className="flex items-start space-x-2 p-2 bg-red-50 rounded"
                              >
                                <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" />
                                <div className="flex-1 text-sm">
                                  <span className="font-medium">
                                    第{error.row}行 {error.field}:
                                  </span>
                                  <span className="text-red-600 ml-1">
                                    {error.message}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BOMChecker;
