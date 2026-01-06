import React, { useState } from 'react';
import {
  LogOut,
  Plus,
  MessageSquare,
  Trash2,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
} from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

const Sidebar = ({
  user,
  onLogout,
  collapsed,
  onToggleCollapse,
  conversations,
  currentConversationId,
  onNewConversation,
  onSwitchConversation,
  onDeleteConversation,
  theme = 'light',
}) => {
  const [hoveredConvId, setHoveredConvId] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [conversationToDelete, setConversationToDelete] = useState(null);

  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return '刚刚';
      if (diffMins < 60) return `${diffMins}分钟前`;
      if (diffHours < 24) return `${diffHours}小时前`;
      if (diffDays < 7) return `${diffDays}天前`;

      return date.toLocaleDateString('zh-CN', {
        month: '2-digit',
        day: '2-digit',
      });
    } catch {
      return '';
    }
  };

  // 打开删除确认弹窗
  const handleDeleteClick = (e, convId) => {
    e.stopPropagation();
    setConversationToDelete(convId);
    setDeleteDialogOpen(true);
  };

  // 确认删除
  const handleConfirmDelete = () => {
    if (conversationToDelete) {
      onDeleteConversation(conversationToDelete);
      setConversationToDelete(null);
    }
  };

  // 收缩状态的侧边栏
  if (collapsed) {
    return (
      <div
        className={`w-16 shadow-lg border-r fixed left-0 top-0 h-full z-10 flex flex-col ${
          theme === 'dark'
            ? 'bg-gray-900 border-gray-700'
            : 'bg-white border-gray-200'
        }`}
      >
        {/* 展开按钮 */}
        <div
          className={`p-4 border-b ${
            theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
          }`}
        >
          <button
            onClick={onToggleCollapse}
            className={`w-full p-2 rounded-md transition-colors ${
              theme === 'dark'
                ? 'text-gray-400 hover:bg-gray-800'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            title="展开侧边栏"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* 新建对话按钮 */}
        <div className="p-4">
          <button
            onClick={onNewConversation}
            className="w-full p-2 text-white bg-orange-500 hover:bg-orange-600 rounded-md transition-colors flex items-center justify-center"
            title="新建对话"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>

        {/* 用户信息 */}
        <div className="flex-1"></div>
        <div
          className={`p-4 border-t ${
            theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
          }`}
        >
          <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center mx-auto">
            <span className="text-white text-xs font-medium">
              {user?.username?.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 展开状态的侧边栏
  return (
    <>
      <div
        className={`w-64 shadow-lg border-r fixed left-0 top-0 h-full z-10 flex flex-col ${
          theme === 'dark'
            ? 'bg-gray-900 border-gray-700'
            : 'bg-white border-gray-200'
        }`}
      >
        {/* 顶部：Logo和收缩按钮 */}
        <div
          className={`px-4 py-5 border-b flex items-center justify-between ${
            theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
          }`}
        >
          <img src="/logo.jpg" alt="美嘉" className="h-8 object-contain" />
          <button
            onClick={onToggleCollapse}
            className={`p-1.5 rounded-md transition-colors ${
              theme === 'dark'
                ? 'text-gray-400 hover:bg-gray-800'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
            title="收缩侧边栏"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        {/* 新建对话按钮 */}
        <div className="p-3">
          <button
            onClick={onNewConversation}
            className={`w-full flex items-center space-x-3 border py-2.5 px-3 rounded-lg transition-colors group ${
              theme === 'dark'
                ? 'bg-gray-900 hover:bg-gray-800 border-gray-700 text-gray-300'
                : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'
            }`}
          >
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Plus className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium">新对话</span>
          </button>
        </div>

        {/* 对话列表 */}
        <div className="flex-1 overflow-y-auto px-3">
          {/* 最近对话标题 */}
          {conversations.length > 0 && (
            <div className="mb-2 mt-2">
              <h2
                className={`text-xs font-medium px-2 ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                }`}
              >
                最近对话
              </h2>
            </div>
          )}

          {/* 对话列表 */}
          {conversations.length === 0 ? (
            <div className="py-8 text-center">
              <MessageSquare
                className={`h-8 w-8 mx-auto mb-2 ${
                  theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
                }`}
              />
              <p
                className={`text-sm ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                }`}
              >
                暂无对话记录
              </p>
            </div>
          ) : (
            <div className="space-y-0.5">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  onMouseEnter={() => setHoveredConvId(conv.id)}
                  onMouseLeave={() => setHoveredConvId(null)}
                  onClick={() => onSwitchConversation(conv.id)}
                  className={`group relative flex items-start space-x-2 px-2 py-2 rounded-lg cursor-pointer transition-colors ${
                    currentConversationId === conv.id
                      ? theme === 'dark'
                        ? 'bg-gray-800'
                        : 'bg-gray-100'
                      : theme === 'dark'
                      ? 'hover:bg-gray-800'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <MessageSquare
                    className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                      currentConversationId === conv.id
                        ? theme === 'dark'
                          ? 'text-gray-400'
                          : 'text-gray-700'
                        : theme === 'dark'
                        ? 'text-gray-600'
                        : 'text-gray-400'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm truncate ${
                        currentConversationId === conv.id
                          ? theme === 'dark'
                            ? 'text-gray-200 font-medium'
                            : 'text-gray-900 font-medium'
                          : theme === 'dark'
                          ? 'text-gray-400'
                          : 'text-gray-700'
                      }`}
                    >
                      {conv.title}
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${
                        theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
                      }`}
                    >
                      {formatTime(conv.updatedAt)}
                    </p>
                  </div>

                  {/* 删除按钮 */}
                  {hoveredConvId === conv.id && (
                    <button
                      onClick={(e) => handleDeleteClick(e, conv.id)}
                      className={`p-1 rounded transition-colors ${
                        theme === 'dark'
                          ? 'text-gray-500 hover:text-red-400 hover:bg-red-900/20'
                          : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                      }`}
                      title="删除对话"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 底部：用户信息和登出 */}
        <div
          className={`border-t p-3 ${
            theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
          }`}
        >
          {/* 用户信息 */}
          <div
            className={`flex items-center space-x-3 px-2 py-2 rounded-lg transition-colors mb-2 ${
              theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
            }`}
          >
            <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-medium">
                {user?.username?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-medium truncate ${
                  theme === 'dark' ? 'text-gray-200' : 'text-gray-900'
                }`}
              >
                {user?.username}
              </p>
              <p
                className={`text-xs ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                }`}
              >
                {user?.role === 'admin'
                  ? '管理员'
                  : user?.role === 'guest'
                  ? '访客'
                  : '用户'}
              </p>
            </div>
            <button
              className={`p-1 ${
                theme === 'dark'
                  ? 'text-gray-500 hover:text-gray-300'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>

          {/* 登出按钮 */}
          <button
            onClick={onLogout}
            className={`w-full flex items-center justify-center space-x-2 border py-2 px-3 rounded-lg transition-colors text-sm ${
              theme === 'dark'
                ? 'border-gray-700 hover:bg-gray-800 text-gray-300'
                : 'border-gray-200 hover:bg-gray-50 text-gray-700'
            }`}
          >
            <LogOut className="h-4 w-4" />
            <span>退出登录</span>
          </button>
        </div>
      </div>

      {/* 删除确认弹窗 */}
      <ConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setConversationToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="删除对话"
        message="确定要删除这个对话吗？删除后将无法恢复。"
      />
    </>
  );
};

export default Sidebar;
