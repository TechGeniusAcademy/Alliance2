import { useState } from 'react';
import { 
  FiSearch,
  FiMessageSquare,
  FiPhone,
  FiVideo,
  FiMoreVertical,
  FiPaperclip,
  FiSend,
  FiClipboard
} from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import styles from './Messages.module.css';

interface Conversation {
  id: number;
  user: {
    name: string;
    avatar?: string;
    isOnline: boolean;
  };
  lastMessage: string;
  time: string;
  unread: number;
  orderNumber?: string;
}

interface Message {
  id: number;
  text: string;
  time: string;
  isSent: boolean;
  date?: string;
}

export const DashboardMessagesPage = () => {
  const { t } = useLanguage();
  const [activeConversation, setActiveConversation] = useState<number>(1);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [conversations] = useState<Conversation[]>([
    {
      id: 1,
      user: {
        name: 'Елена Петрова',
        isOnline: true
      },
      lastMessage: 'Когда можно посмотреть готовые образцы материалов?',
      time: '10:45',
      unread: 2,
      orderNumber: 'ORD-2024-001'
    },
    {
      id: 2,
      user: {
        name: 'Сергей Козлов',
        isOnline: true
      },
      lastMessage: 'Договорились, жду вас завтра в 14:00',
      time: '09:30',
      unread: 0,
      orderNumber: 'ORD-2024-002'
    },
    {
      id: 3,
      user: {
        name: 'Анна Сидорова',
        isOnline: false
      },
      lastMessage: 'Спасибо за отличную работу! Рекомендую всем.',
      time: 'Вчера',
      unread: 0,
      orderNumber: 'ORD-2024-003'
    },
    {
      id: 4,
      user: {
        name: 'Максим Волков',
        isOnline: false
      },
      lastMessage: 'Хорошо, давайте обсудим детали',
      time: 'Вчера',
      unread: 1,
      orderNumber: 'ORD-2024-004'
    },
    {
      id: 5,
      user: {
        name: 'Диана Каримова',
        isOnline: true
      },
      lastMessage: 'Можно изменить цвет фасадов?',
      time: 'Пн',
      unread: 0
    }
  ]);

  const [messages] = useState<Record<number, Message[]>>({
    1: [
      { id: 1, text: 'Здравствуйте! Я по поводу заказа на кухонный гарнитур.', time: '10:00', isSent: false, date: 'Сегодня' },
      { id: 2, text: 'Добрый день! Да, конечно, слушаю вас.', time: '10:05', isSent: true },
      { id: 3, text: 'Хотела уточнить по срокам изготовления. Когда примерно будет готово?', time: '10:15', isSent: false },
      { id: 4, text: 'Если все материалы в наличии, то около 3 недель. Сейчас как раз закупаем фурнитуру.', time: '10:20', isSent: true },
      { id: 5, text: 'Отлично! А можно выбрать другую ручку для ящиков?', time: '10:30', isSent: false },
      { id: 6, text: 'Да, могу показать каталог с вариантами. Встретимся в шоуруме?', time: '10:35', isSent: true },
      { id: 7, text: 'Когда можно посмотреть готовые образцы материалов?', time: '10:45', isSent: false }
    ],
    2: [
      { id: 1, text: 'Здравствуйте! Хочу заказать шкаф-купе.', time: '09:00', isSent: false, date: 'Сегодня' },
      { id: 2, text: 'Добрый день! Расскажите, какой размер вам нужен?', time: '09:10', isSent: true },
      { id: 3, text: 'Ширина 4 метра, высота до потолка 2.7м', time: '09:15', isSent: false },
      { id: 4, text: 'Понял. Могу приехать на замер завтра. Вам удобно?', time: '09:20', isSent: true },
      { id: 5, text: 'Договорились, жду вас завтра в 14:00', time: '09:30', isSent: false }
    ],
    3: [
      { id: 1, text: 'Мебель установлена, все работает отлично!', time: '15:00', isSent: false, date: 'Вчера' },
      { id: 2, text: 'Рад, что вам понравилось! Если будут вопросы - обращайтесь.', time: '15:10', isSent: true },
      { id: 3, text: 'Спасибо за отличную работу! Рекомендую всем.', time: '15:15', isSent: false }
    ]
  });

  const currentConversation = conversations.find(c => c.id === activeConversation);
  const currentMessages = messages[activeConversation] || [];

  const filteredConversations = conversations.filter(c =>
    c.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Here would be the logic to send the message
      setMessageText('');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>{t('dashboard.messages')}</h1>
        <p>Общайтесь с клиентами по активным заказам</p>
      </div>

      <div className={styles.chatContainer}>
        {/* Conversations List */}
        <div className={styles.conversationsList}>
          <div className={styles.searchBox}>
            <div className={styles.searchWrapper}>
              <FiSearch />
              <input
                type="text"
                placeholder="Поиск сообщений..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className={styles.conversations}>
            {filteredConversations.map(conversation => (
              <div
                key={conversation.id}
                className={`${styles.conversationItem} ${activeConversation === conversation.id ? styles.active : ''} ${conversation.unread > 0 ? styles.unread : ''}`}
                onClick={() => setActiveConversation(conversation.id)}
              >
                <div className={styles.conversationAvatar}>
                  {conversation.user.avatar ? (
                    <img src={conversation.user.avatar} alt={conversation.user.name} />
                  ) : (
                    conversation.user.name.charAt(0)
                  )}
                  {conversation.user.isOnline && <span className={styles.onlineIndicator} />}
                </div>
                <div className={styles.conversationInfo}>
                  <div className={styles.conversationHeader}>
                    <span className={styles.conversationName}>{conversation.user.name}</span>
                    <span className={styles.conversationTime}>{conversation.time}</span>
                  </div>
                  <div className={styles.conversationPreview}>
                    <span className={styles.previewText}>{conversation.lastMessage}</span>
                    {conversation.unread > 0 && (
                      <span className={styles.unreadBadge}>{conversation.unread}</span>
                    )}
                  </div>
                  {conversation.orderNumber && (
                    <span className={styles.orderTag}>
                      <FiClipboard /> {conversation.orderNumber}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={styles.chatArea}>
          {currentConversation ? (
            <>
              <div className={styles.chatHeader}>
                <div className={styles.chatUserInfo}>
                  <div className={styles.chatAvatar}>
                    {currentConversation.user.avatar ? (
                      <img src={currentConversation.user.avatar} alt={currentConversation.user.name} />
                    ) : (
                      currentConversation.user.name.charAt(0)
                    )}
                  </div>
                  <div className={styles.chatUserDetails}>
                    <h3>{currentConversation.user.name}</h3>
                    <p className={currentConversation.user.isOnline ? '' : styles.offline}>
                      {currentConversation.user.isOnline ? '● Онлайн' : '○ Не в сети'}
                    </p>
                  </div>
                </div>
                <div className={styles.chatActions}>
                  <button className={styles.chatActionBtn}>
                    <FiPhone />
                  </button>
                  <button className={styles.chatActionBtn}>
                    <FiVideo />
                  </button>
                  <button className={styles.chatActionBtn}>
                    <FiMoreVertical />
                  </button>
                </div>
              </div>

              <div className={styles.messagesContainer}>
                {currentMessages.map((message, index) => (
                  <div key={message.id}>
                    {message.date && (index === 0 || currentMessages[index - 1]?.date !== message.date) && (
                      <div className={styles.dateDivider}>
                        <span>{message.date}</span>
                      </div>
                    )}
                    <div className={`${styles.messageGroup} ${message.isSent ? styles.sent : styles.received}`}>
                      <div className={styles.messageBubble}>
                        {message.text}
                      </div>
                      <span className={styles.messageTime}>{message.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.messageInput}>
                <button className={styles.attachBtn}>
                  <FiPaperclip />
                </button>
                <div className={styles.inputWrapper}>
                  <textarea
                    placeholder="Введите сообщение..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    rows={1}
                  />
                </div>
                <button 
                  className={styles.sendBtn}
                  onClick={handleSendMessage}
                  disabled={!messageText.trim()}
                >
                  <FiSend />
                </button>
              </div>
            </>
          ) : (
            <div className={styles.emptyChat}>
              <div className={styles.emptyChatIcon}>
                <FiMessageSquare />
              </div>
              <h3>Выберите чат</h3>
              <p>Выберите диалог из списка слева, чтобы начать общение</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
