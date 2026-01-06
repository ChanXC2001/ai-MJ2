// src/components/InventoryUpdate.js
import React, { useState, useEffect } from 'react';
import {
  Database,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Clock,
  Plus,
  Search,
} from 'lucide-react';

const InventoryUpdate = ({ theme = 'light' }) => {
  const [connectionStatus, setConnectionStatus] = useState('connected'); // connected, disconnected, checking
  const [updateHistory, setUpdateHistory] = useState([
    {
      id: 1,
      timestamp: '2025-08-26 14:32:15',
      type: '批量更新',
      status: 'completed',
      records: 125,
      description: '物料主数据更新',
    },
    {
      id: 2,
      timestamp: '2025-08-26 13:15:42',
      type: '增量更新',
      status: 'completed',
      records: 38,
      description: '新增物料信息',
    },
    {
      id: 3,
      timestamp: '2025-08-26 10:25:33',
      type: '批量更新',
      status: 'failed',
      records: 0,
      description: '库存数据同步失败',
      error: '数据库连接超时',
    },
  ]);
  const [newUpdateForm, setNewUpdateForm] = useState({
    type: 'batch',
    description: '',
    source: 'manual',
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // 模拟数据库连接状态检查
  useEffect(() => {
    const checkConnection = () => {
      setConnectionStatus('checking');
      setTimeout(() => {
        setConnectionStatus(Math.random() > 0.1 ? 'connected' : 'disconnected');
      }, 1000);
    };

    checkConnection();
    const interval = setInterval(checkConnection, 30000); // 每30秒检查一次

    return () => clearInterval(interval);
  }, []);

  // 执行更新操作
  const executeUpdate = async () => {
    if (!newUpdateForm.description.trim()) return;

    setIsUpdating(true);

    // 模拟更新过程
    setTimeout(() => {
      const newUpdate = {
        id: Date.now(),
        timestamp: new Date().toLocaleString('zh-CN'),
        type: newUpdateForm.type === 'batch' ? '批量更新' : '增量更新',
        status: Math.random() > 0.2 ? 'completed' : 'failed',
        records: Math.floor(Math.random() * 200) + 10,
        description: newUpdateForm.description,
        error: Math.random() > 0.2 ? null : '部分数据格式错误',
      };

      setUpdateHistory((prev) => [newUpdate, ...prev]);
      setIsUpdating(false);
      setShowAddForm(false);
      setNewUpdateForm({ type: 'batch', description: '', source: 'manual' });
    }, 3000);
  };

  // 重新连接数据库
  const reconnectDatabase = () => {
    setConnectionStatus('checking');
    setTimeout(() => {
      setConnectionStatus('connected');
    }, 2000);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'running':
        return <Clock className="h-4 w-4 text-blue-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'running':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4">
      <div className="max-w-4xl mx-auto">
        {/* 数据库连接状态 */}
        <div
          className={`border rounded-lg p-6 mb-6 ${
            theme === 'dark'
              ? 'bg-gray-800 border-gray-700'
              : 'bg-white border-gray-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Database className="h-8 w-8 text-blue-600" />
              <div>
                <h3
                  className={`text-lg font-semibold ${
                    theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
                  }`}
                >
                  数据库连接状态
                </h3>
                <div className="flex items-center space-x-2 mt-1">
                  {connectionStatus === 'connected' && (
                    <>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-green-600">已连接</span>
                    </>
                  )}
                  {connectionStatus === 'disconnected' && (
                    <>
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-sm text-red-600">连接断开</span>
                    </>
                  )}
                  {connectionStatus === 'checking' && (
                    <>
                      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-yellow-600">检查中...</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              {connectionStatus === 'disconnected' && (
                <button
                  onClick={reconnectDatabase}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>重新连接</span>
                </button>
              )}

              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                disabled={connectionStatus !== 'connected'}
              >
                <Plus className="h-4 w-4" />
                <span>新建更新任务</span>
              </button>
            </div>
          </div>
        </div>

        {/* 新建更新任务表单 */}
        {showAddForm && (
          <div
            className={`border rounded-lg p-6 mb-6 ${
              theme === 'dark'
                ? 'bg-gray-800 border-gray-700'
                : 'bg-white border-gray-200'
            }`}
          >
            <h4
              className={`text-md font-semibold mb-4 ${
                theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
              }`}
            >
              新建更新任务
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  更新类型
                </label>
                <select
                  value={newUpdateForm.type}
                  onChange={(e) =>
                    setNewUpdateForm((prev) => ({
                      ...prev,
                      type: e.target.value,
                    }))
                  }
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-200'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  <option value="batch">批量更新</option>
                  <option value="incremental">增量更新</option>
                </select>
              </div>

              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  数据源
                </label>
                <select
                  value={newUpdateForm.source}
                  onChange={(e) =>
                    setNewUpdateForm((prev) => ({
                      ...prev,
                      source: e.target.value,
                    }))
                  }
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-200'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  <option value="manual">手动输入</option>
                  <option value="file">文件导入</option>
                  <option value="api">API同步</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label
                className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                任务描述
              </label>
              <textarea
                value={newUpdateForm.description}
                onChange={(e) =>
                  setNewUpdateForm((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-500'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                }`}
                rows="3"
                placeholder="请描述此次更新的内容..."
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={executeUpdate}
                disabled={!newUpdateForm.description.trim() || isUpdating}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isUpdating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>执行中...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    <span>执行更新</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewUpdateForm({
                    type: 'batch',
                    description: '',
                    source: 'manual',
                  });
                }}
                className={`px-4 py-2 border rounded-md transition-colors ${
                  theme === 'dark'
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                取消
              </button>
            </div>
          </div>
        )}

        {/* 更新历史记录 */}
        <div
          className={`border rounded-lg p-6 ${
            theme === 'dark'
              ? 'bg-gray-800 border-gray-700'
              : 'bg-white border-gray-200'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h4
              className={`text-md font-semibold ${
                theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
              }`}
            >
              更新历史
            </h4>
            <div className="flex items-center space-x-2">
              <Search
                className={`h-4 w-4 ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                }`}
              />
              <input
                type="text"
                placeholder="搜索更新记录..."
                className={`px-3 py-1 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-500'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                }`}
              />
            </div>
          </div>

          <div className="space-y-3">
            {updateHistory.map((record) => (
              <div
                key={record.id}
                className={`border rounded-lg p-4 transition-colors ${
                  theme === 'dark'
                    ? 'border-gray-700 hover:bg-gray-700'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(record.status)}
                    <div>
                      <p
                        className={`font-medium ${
                          theme === 'dark' ? 'text-gray-200' : 'text-gray-900'
                        }`}
                      >
                        {record.description}
                      </p>
                      <p
                        className={`text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                        }`}
                      >
                        {record.timestamp}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p
                        className={`text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      >
                        影响记录
                      </p>
                      <p
                        className={`font-semibold ${
                          theme === 'dark' ? 'text-gray-200' : 'text-gray-900'
                        }`}
                      >
                        {record.records}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {record.status === 'completed'
                        ? '完成'
                        : record.status === 'failed'
                        ? '失败'
                        : '运行中'}
                    </span>
                  </div>
                </div>

                {record.error && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
                    <strong>错误信息:</strong> {record.error}
                  </div>
                )}

                <div
                  className={`mt-2 flex items-center justify-between text-xs ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  <span>类型: {record.type}</span>
                  <button className="text-blue-600 hover:text-blue-800">
                    查看详情
                  </button>
                </div>
              </div>
            ))}
          </div>

          {updateHistory.length === 0 && (
            <div className="text-center py-8">
              <Database
                className={`h-12 w-12 mx-auto mb-4 ${
                  theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
                }`}
              />
              <p
                className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}
              >
                暂无更新记录
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InventoryUpdate;
