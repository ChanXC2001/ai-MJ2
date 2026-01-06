import React, { useState, useRef, useEffect } from 'react';
import {
  Settings,
  MessageCircle,
  Database,
  FileText,
  Send,
  Menu,
  Sun,
  Moon,
  Users as UsersIcon,
} from 'lucide-react';
import { apiService } from './services/api';
import { generateId } from './utils/helpers';
import ChatMessage from './components/ChatMessage';
import LoadingDots from './components/LoadingDots';
import Sidebar from './components/Sidebar';
import BOMChecker from './components/BOMChecker';
import InventoryUpdate from './components/InventoryUpdate';
import UserManagement from './components/UserManagement';
import AuthPage from './components/AuthPage';

const App = () => {
  const [activeTab, setActiveTab] = useState('智能问答');
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState('light');

  // 对话管理
  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const [messages, setMessages] = useState([]);

  const messagesEndRef = useRef(null);

  // 组件加载时初始化
  useEffect(() => {
    // 检查用户登录状态
    const savedUser = localStorage.getItem('userInfo');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);

        // 加载对话历史
        loadConversations(userData.username);
      } catch (error) {
        console.error('解析用户信息失败:', error);
        localStorage.removeItem('userInfo');
      }
    }

    // 加载主题设置
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
  }, []);

  // 切换主题
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  // 加载对话历史
  const loadConversations = (username) => {
    const savedConversations = localStorage.getItem(
      `conversations_${username}`
    );
    if (savedConversations) {
      try {
        const conversationList = JSON.parse(savedConversations);
        setConversations(conversationList);

        // 如果有对话，加载最新的一个
        if (conversationList.length > 0) {
          const latestConv = conversationList[0];
          setCurrentConversationId(latestConv.id);
          setMessages(latestConv.messages || []);
        } else {
          // 创建新对话
          createNewConversation();
        }
      } catch (error) {
        console.error('加载对话历史失败:', error);
        createNewConversation();
      }
    } else {
      // 创建第一个对话
      createNewConversation();
    }
  };

  // 保存对话到localStorage
  const saveConversations = (convList) => {
    if (user) {
      localStorage.setItem(
        `conversations_${user.username}`,
        JSON.stringify(convList)
      );
    }
  };

  // 创建新对话
  const createNewConversation = () => {
    const newConv = {
      id: generateId(),
      title: '新对话',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: generateId(),
          type: 'ai',
          content: `欢迎您，${
            user?.username || ''
          }！我是AI知识库助手，有什么问题可以随时向我提问。`,
          timestamp: new Date().toISOString(),
        },
      ],
    };

    setConversations((prev) => {
      const updated = [newConv, ...prev];
      saveConversations(updated);
      return updated;
    });
    setCurrentConversationId(newConv.id);
    setMessages(newConv.messages);
  };

  // 切换对话
  const switchConversation = (conversationId) => {
    const conv = conversations.find((c) => c.id === conversationId);
    if (conv) {
      setCurrentConversationId(conversationId);
      setMessages(conv.messages || []);
    }
  };

  // 删除对话
  const deleteConversation = (conversationId) => {
    const updatedConvs = conversations.filter((c) => c.id !== conversationId);
    setConversations(updatedConvs);
    saveConversations(updatedConvs);

    // 如果删除的是当前对话
    if (conversationId === currentConversationId) {
      if (updatedConvs.length > 0) {
        switchConversation(updatedConvs[0].id);
      } else {
        createNewConversation();
      }
    }
  };

  // 更新当前对话的消息
  useEffect(() => {
    if (currentConversationId && messages.length > 0) {
      setConversations((prev) => {
        const updated = prev.map((conv) => {
          if (conv.id === currentConversationId) {
            // 根据第一条用户消息生成标题
            const firstUserMsg = messages.find((m) => m.type === 'user');
            const title = firstUserMsg
              ? firstUserMsg.content.slice(0, 30) +
                (firstUserMsg.content.length > 30 ? '...' : '')
              : '新对话';

            return {
              ...conv,
              title,
              messages,
              updatedAt: new Date().toISOString(),
            };
          }
          return conv;
        });
        saveConversations(updated);
        return updated;
      });
    }
  }, [messages, currentConversationId]);

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  // 处理用户登录成功
  const handleLoginSuccess = (userInfo) => {
    setUser(userInfo);
    setActiveTab('智能问答');
    loadConversations(userInfo.username);
  };

  // 处理用户登出
  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    setMessages([]);
    setConversations([]);
    setCurrentConversationId(null);
    setActiveTab('智能问答');
  };

  // 处理问题提交
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    const userMessage = {
      id: generateId(),
      type: 'user',
      content: question,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiService.askQuestion(question);

      if (response.success) {
        const aiMessage = {
          id: generateId(),
          type: 'ai',
          content: response.data.answer,
          timestamp: response.data.asked_at,
          question: response.data.question,
        };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        throw new Error(response.error);
      }
    } catch (error) {
      console.error('提问失败:', error);
      setError(error.message);
      const errorMessage = {
        id: generateId(),
        type: 'ai',
        content: `抱歉，我遇到了一些问题：${error.message}`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }

    setQuestion('');
  };

  // 定义标签页 - 根据用户角色动态显示
  const tabs = [
    { name: '智能问答', icon: MessageCircle },
    { name: '企业知识库采集器', icon: Database },
    { name: '工艺知识库管理', icon: FileText },
    // 只有管理员才能看到用户管理
    ...(user?.role === 'admin' ? [{ name: '用户管理', icon: UsersIcon }] : []),
  ];

  // 根据激活的标签页渲染不同内容
  const renderTabContent = () => {
    switch (activeTab) {
      case '企业知识库采集器':
        return <BOMChecker theme={theme} />;
      case '工艺知识库管理':
        return <InventoryUpdate theme={theme} />;
      case '用户管理':
        // 只有管理员才能访问
        if (user?.role === 'admin') {
          return <UserManagement theme={theme} currentUser={user} />;
        }
        return null;
      case '智能问答':
      default:
        return (
          <>
            {/* 消息显示区域 - 可滚动 */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <MessageCircle
                      className={`h-12 w-12 mx-auto mb-4 ${
                        theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
                      }`}
                    />
                    <p
                      className={
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }
                    >
                      欢迎使用AI知识库问答系统
                    </p>
                    <p
                      className={`text-sm mt-1 ${
                        theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                      }`}
                    >
                      请在下方输入您的问题
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  {messages.map((message) => (
                    <ChatMessage
                      key={message.id}
                      message={message}
                      theme={theme}
                    />
                  ))}
                  {isLoading && (
                    <div className="flex justify-start mb-4">
                      <div
                        className={`px-4 py-3 rounded-lg max-w-xs lg:max-w-md ${
                          theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
                        }`}
                      >
                        <LoadingDots theme={theme} />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* 固定的输入区域 */}
            <div
              className={`border-t px-6 py-4 flex-shrink-0 ${
                theme === 'dark'
                  ? 'bg-gray-900 border-gray-700'
                  : 'bg-white border-gray-200'
              }`}
            >
              <div className="relative">
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  className={`w-full px-4 py-3 pr-12 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                    theme === 'dark'
                      ? 'bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                  }`}
                  rows="2"
                  placeholder="请输入您的问题... (Enter发送，Shift+Enter换行)"
                  disabled={isLoading}
                />
                <button
                  onClick={handleSubmit}
                  disabled={!question.trim() || isLoading}
                  className="absolute right-3 bottom-3 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        );
    }
  };

  // 如果未登录，显示登录页面
  if (!user) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  // 已登录，显示主界面
  return (
    <div
      className={`h-screen flex overflow-hidden ${
        theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
      }`}
    >
      {/* 左侧侧边栏 */}
      <Sidebar
        user={user}
        onLogout={handleLogout}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        conversations={conversations}
        currentConversationId={currentConversationId}
        onNewConversation={createNewConversation}
        onSwitchConversation={switchConversation}
        onDeleteConversation={deleteConversation}
        theme={theme}
      />

      {/* 主内容区 */}
      <div
        className={`flex-1 flex flex-col h-screen transition-all duration-300 ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        } ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}
      >
        {/* 顶部标题和标签区 */}
        <div
          className={`border-b px-6 py-4 flex-shrink-0 ${
            theme === 'dark'
              ? 'bg-gray-900 border-gray-700'
              : 'bg-white border-gray-200'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              {sidebarCollapsed && (
                <button
                  onClick={() => setSidebarCollapsed(false)}
                  className={`p-2 rounded-md ${
                    theme === 'dark'
                      ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Menu className="h-5 w-5" />
                </button>
              )}
              <h1
                className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
                }`}
              >
                美嘉AI知识库系统
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div
                className={`flex items-center space-x-2 text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                <UsersIcon className="h-4 w-4" />
                <span>
                  {user.username} (
                  {user.role === 'admin'
                    ? '管理员'
                    : user.role === 'guest'
                    ? '访客'
                    : '用户'}
                  )
                </span>
              </div>

              {/* 主题切换按钮 */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-md transition-colors ${
                  theme === 'dark'
                    ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
                title={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>

              <button
                className={`p-2 rounded-md ${
                  theme === 'dark'
                    ? 'text-gray-400 hover:text-gray-200'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* 标签栏 */}
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex items-center space-x-2 pb-2 px-1 border-b-2 transition-colors ${
                    activeTab === tab.name
                      ? 'border-red-500 text-red-600'
                      : theme === 'dark'
                      ? 'border-transparent text-gray-400 hover:text-gray-200'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 动态内容区域 */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default App;
