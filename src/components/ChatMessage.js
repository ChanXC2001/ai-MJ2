import React from 'react';
import { formatTime } from '../utils/helpers';

const ChatMessage = ({ message, theme = 'light' }) => {
  const isUser = message.type === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6`}>
      <div
        className={`max-w-sm md:max-w-2xl lg:max-w-3xl px-5 py-4 rounded-2xl ${
          isUser
            ? 'bg-blue-600 text-white'
            : theme === 'dark'
            ? 'bg-gray-800 text-gray-200'
            : 'bg-gray-100 text-gray-900'
        }`}
      >
        <p className="text-base leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
        {message.timestamp && (
          <p
            className={`text-xs mt-3 opacity-75 ${
              isUser
                ? 'text-blue-100'
                : theme === 'dark'
                ? 'text-gray-400'
                : 'text-gray-500'
            }`}
          >
            {formatTime(message.timestamp)}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
