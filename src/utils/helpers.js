// 工具函数
export const formatTime = (timeString) => {
  try {
    const date = new Date(timeString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch (error) {
    return new Date().toLocaleString('zh-CN');
  }
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// 对话管理工具函数
export const saveConversation = (username, conversation) => {
  const key = `conversations_${username}`;
  const saved = localStorage.getItem(key);
  let conversations = [];

  if (saved) {
    try {
      conversations = JSON.parse(saved);
    } catch (error) {
      console.error('解析对话数据失败:', error);
    }
  }

  // 查找是否已存在
  const index = conversations.findIndex((c) => c.id === conversation.id);
  if (index !== -1) {
    conversations[index] = conversation;
  } else {
    conversations.unshift(conversation);
  }

  // 限制最多保存50个对话
  if (conversations.length > 50) {
    conversations = conversations.slice(0, 50);
  }

  localStorage.setItem(key, JSON.stringify(conversations));
};

export const loadConversations = (username) => {
  const key = `conversations_${username}`;
  const saved = localStorage.getItem(key);

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (error) {
      console.error('加载对话数据失败:', error);
      return [];
    }
  }

  return [];
};

export const deleteConversation = (username, conversationId) => {
  const key = `conversations_${username}`;
  const saved = localStorage.getItem(key);

  if (saved) {
    try {
      let conversations = JSON.parse(saved);
      conversations = conversations.filter((c) => c.id !== conversationId);
      localStorage.setItem(key, JSON.stringify(conversations));
      return conversations;
    } catch (error) {
      console.error('删除对话失败:', error);
    }
  }

  return [];
};
