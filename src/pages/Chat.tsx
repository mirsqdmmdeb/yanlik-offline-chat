import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getChatResponse } from '@/lib/chatResponses';
import { getGPT6Response } from '@/lib/gpt6Engine';
import { useToast } from '@/hooks/use-toast';
import { useVoiceChat } from '@/hooks/useVoiceChat';
import { useFavorites } from '@/hooks/useFavorites';
import { FavoritesPanel } from '@/components/FavoritesPanel';
import { SearchDialog } from '@/components/SearchDialog';
import { AbuseReportDialog } from '@/components/AbuseReportDialog';
import { analytics } from '@/lib/analytics';

// Chat components
import ChatHeader from '@/components/chat/ChatHeader';
import ChatSidebar from '@/components/chat/ChatSidebar';
import ChatMessage from '@/components/chat/ChatMessage';
import ChatInput from '@/components/chat/ChatInput';
import TypingIndicator from '@/components/chat/TypingIndicator';
import WelcomeScreen from '@/components/chat/WelcomeScreen';
import FileUploadDialog from '@/components/chat/FileUploadDialog';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  feedback?: 'positive' | 'negative';
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: Date;
}

const STORAGE_KEY = 'yanlik_conversations';
const FEEDBACK_KEY = 'yanlik_message_feedback';

// Hassas veri kalıpları
const SENSITIVE_PATTERNS = [
  { pattern: /\b\d{11}\b/g, name: 'T.C. Kimlik No', description: '11 haneli kimlik numarası tespit edildi' },
  { pattern: /\b\d{16}\b/g, name: 'Kredi Kartı', description: '16 haneli kart numarası tespit edildi' },
  { pattern: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, name: 'Kredi Kartı', description: 'Kart numarası formatı tespit edildi' },
  { pattern: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, name: 'E-posta', description: 'E-posta adresi tespit edildi' },
  { pattern: /\b05\d{9}\b/g, name: 'Telefon', description: 'Cep telefonu numarası tespit edildi' },
  { pattern: /\bTR\d{24}\b/gi, name: 'IBAN', description: 'IBAN numarası tespit edildi' },
];

const Chat = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [useAdvancedAI, setUseAdvancedAI] = useState(true);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showAbuseReport, setShowAbuseReport] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [reportingMessage, setReportingMessage] = useState<Message | null>(null);
  const [sensitiveWarning, setSensitiveWarning] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isListening, isSpeaking, startListening, stopListening, speak, stopSpeaking } = useVoiceChat();
  const { addFavorite, isFavorite } = useFavorites();

  // Get current conversation messages
  const currentConversation = conversations.find(c => c.id === currentConversationId);
  const messages = currentConversation?.messages || [];

  // Hassas veri kontrolü
  const checkSensitiveData = (text: string): string | null => {
    for (const { pattern, name, description } of SENSITIVE_PATTERNS) {
      if (pattern.test(text)) {
        pattern.lastIndex = 0;
        return `⚠️ ${name}: ${description}. Bu veriyi paylaşmak istemeyebilirsiniz.`;
      }
    }
    return null;
  };

  // Input değiştiğinde hassas veri kontrolü
  useEffect(() => {
    if (input.length > 5) {
      const warning = checkSensitiveData(input);
      setSensitiveWarning(warning);
    } else {
      setSensitiveWarning(null);
    }
  }, [input]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyboard = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        setShowFavorites(true);
      }
    };

    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, []);

  // Load conversations from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const loadedConversations = parsed.map((c: Conversation) => ({
          ...c,
          updatedAt: new Date(c.updatedAt),
          messages: c.messages.map((m: Message) => ({
            ...m,
            timestamp: new Date(m.timestamp)
          }))
        }));
        setConversations(loadedConversations);
        if (loadedConversations.length > 0) {
          setCurrentConversationId(loadedConversations[0].id);
        }
      } catch (e) {
        console.error('Failed to load conversations', e);
        createNewConversation();
      }
    } else {
      createNewConversation();
    }
  }, []);

  // Save conversations to localStorage
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
  }, [conversations]);

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const createNewConversation = () => {
    const newConv: Conversation = {
      id: `conv_${Date.now()}`,
      title: 'Yeni Sohbet',
      messages: [{
        role: 'assistant',
        content: '## 👋 Merhaba! Ben YanlikAI\n\nTamamen tarayıcınızda çalışan gelişmiş yapay zeka. Cloud/API yok, internet gerekmez!\n\n**🌟 Öne Çıkan Yetenekler:**\n- 🇹🇷 **Türkiye & 81 İl** bilgisi\n- 🧮 **Hesap Makinesi** (matematiksel işlemler)\n- ⏰ **Saat/Tarih/Kronometre**\n- 💪 **Motivasyon** sözleri\n- 💻 **Programlama** (400+ kategori bilgi)\n- 📄 **PDF/Dosya Okuma** (dosya yükle butonu)\n\n*Ctrl+K: Arama | Ctrl+F: Favoriler*\n\n_Üretici: mirsqdmmdevs_',
        timestamp: new Date()
      }],
      updatedAt: new Date()
    };
    setConversations(prev => [newConv, ...prev]);
    setCurrentConversationId(newConv.id);
  };

  const handleFileProcessed = (content: string, fileName: string) => {
    const truncatedContent = content.length > 3000 
      ? content.slice(0, 3000) + '\n\n[... içerik kısaltıldı ...]'
      : content;
    
    setInput(prev => {
      const prefix = prev.trim() ? prev + '\n\n' : '';
      return `${prefix}📄 **Dosya: ${fileName}**\n\n\`\`\`\n${truncatedContent}\n\`\`\`\n\nBu dosya hakkında ne sormak istersiniz?`;
    });
    
    toast({
      title: '📄 Dosya Eklendi',
      description: `${fileName} içeriği mesaja eklendi.`,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping || !currentConversationId) return;

    // Hassas veri uyarısı varsa onay iste
    if (sensitiveWarning) {
      const confirmed = window.confirm(`${sensitiveWarning}\n\nYine de göndermek istiyor musunuz?`);
      if (!confirmed) return;
    }

    const userMessage: Message = { role: 'user', content: input, timestamp: new Date() };
    const currentInput = input;
    
    // Update conversation with user message
    setConversations(prev => prev.map(c => {
      if (c.id === currentConversationId) {
        const newMessages = [...c.messages, userMessage];
        return {
          ...c,
          messages: newMessages,
          title: c.title === 'Yeni Sohbet' && newMessages.length === 2 
            ? currentInput.slice(0, 40) + (currentInput.length > 40 ? '...' : '')
            : c.title,
          updatedAt: new Date()
        };
      }
      return c;
    }));

    setInput('');
    setSensitiveWarning(null);
    setIsTyping(true);
    
    analytics.chatMessageSent(currentInput.length);

    // Simulate thinking time
    const thinkingTime = Math.min(500 + currentInput.length * 5 + Math.random() * 800, 2000);

    setTimeout(() => {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      
      const response = useAdvancedAI 
        ? getGPT6Response(currentInput, history)
        : getChatResponse(currentInput);
      
      const assistantMessage: Message = { role: 'assistant', content: response, timestamp: new Date() };
      
      setConversations(prev => prev.map(c => {
        if (c.id === currentConversationId) {
          return {
            ...c,
            messages: [...c.messages, assistantMessage],
            updatedAt: new Date()
          };
        }
        return c;
      }));
      
      setIsTyping(false);
      
      if (autoSpeak) {
        const cleanText = response.replace(/[#*`_\[\]()]/g, '').replace(/\n+/g, '. ');
        speak(cleanText);
      }
    }, thinkingTime);
  };

  const handleVoiceInput = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      const started = startListening(
        (text) => {
          setInput(prev => prev ? prev + ' ' + text : text);
          analytics.chatVoiceUsed();
          toast({ title: 'Ses Algılandı', description: `"${text}"` });
        },
        () => {}
      );
      
      if (!started) {
        toast({
          title: 'Hata',
          description: 'Mikrofon erişimi sağlanamadı.',
          variant: 'destructive',
        });
      }
    }
  }, [isListening, startListening, stopListening, toast]);

  const handleSpeakMessage = useCallback((content: string) => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      const cleanText = content.replace(/[#*`_\[\]()]/g, '').replace(/\n+/g, '. ');
      speak(cleanText);
    }
  }, [isSpeaking, stopSpeaking, speak]);

  const handleAddFavorite = useCallback((message: Message) => {
    // Note: isFavorite in the body here is the function from useFavorites, not the boolean result
    // But we need to check if it's already a favorite.
    // The original code used isFavorite(message.content, message.timestamp)
    // We can't access the boolean result easily here without recalculating or passing it.
    // However, isFavorite function is stable if we include it in dependencies.
    if (isFavorite(message.content, message.timestamp)) {
      toast({ title: 'Zaten Favorilerde', description: 'Bu mesaj zaten favorilerinizde.' });
      return;
    }
    
    addFavorite({ content: message.content, role: message.role, timestamp: message.timestamp });
    analytics.favoriteAdded();
    toast({ title: 'Favorilere Eklendi', description: 'Mesaj favorilerinize kaydedildi.' });
  }, [isFavorite, addFavorite, toast]);

  const handleFeedback = useCallback((messageIndex: number, feedback: 'positive' | 'negative') => {
    setConversations(prev => prev.map(c => {
      if (c.id === currentConversationId) {
        return {
          ...c,
          messages: c.messages.map((m, i) => i === messageIndex ? { ...m, feedback } : m)
        };
      }
      return c;
    }));
    
    // We need to access messages[messageIndex] here.
    // Since messages is derived from currentConversation, and currentConversationId is state.
    // We can use functional update for setConversations, but for logging we need the content.
    // Accessing 'messages' here makes this function depend on 'messages', which changes when a new message is added.
    // But it does NOT change when typing (input changes).
    // Wait, 'messages' is const messages = currentConversation?.messages || [];
    // If we type, 'Chat' re-renders. 'messages' array is recreated?
    // currentConversation = conversations.find(...)
    // conversations is state. If state hasn't changed, currentConversation is same object.
    // So messages is same array.
    // So 'messages' dependency is stable during typing.

    const feedbackData = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
    // Use the message from the current scope.
    // But we can't access it inside setConversations callback easily if we want to be safe.
    // Actually we can just use 'messages' from scope because we declared it as dependency.

    if (messages[messageIndex]) {
        feedbackData.push({
        messageContent: messages[messageIndex].content.substring(0, 100),
        feedback,
        timestamp: new Date().toISOString(),
        });
        localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedbackData));
    }
    
    toast({
      title: feedback === 'positive' ? '👍 Teşekkürler!' : '👎 Geri bildirim alındı',
      description: feedback === 'positive' ? 'Olumlu geri bildiriminiz için teşekkürler.' : 'Daha iyi olmak için çalışacağız.',
    });
  }, [currentConversationId, messages, toast]);

  const handleCopyMessage = useCallback((content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
    toast({ title: 'Kopyalandı', description: 'Mesaj panoya kopyalandı.' });
  }, [toast]);

  const handleReportAbuse = useCallback((message: Message) => {
    setReportingMessage(message);
    setShowAbuseReport(true);
  }, []);

  const clearChat = () => {
    if (!currentConversationId) return;
    
    setConversations(prev => prev.map(c => {
      if (c.id === currentConversationId) {
        return {
          ...c,
          messages: [{
            role: 'assistant',
            content: '## 🚀 Yeni Sohbet\n\nSohbet temizlendi. Yeni bir konuşma başlayalım!\n\nSize nasıl yardımcı olabilirim?',
            timestamp: new Date()
          }],
          updatedAt: new Date()
        };
      }
      return c;
    }));
    
    toast({ title: 'Sohbet Temizlendi', description: 'Tüm mesajlar silindi.' });
  };

  const deleteConversation = (id: string) => {
    setConversations(prev => {
      const filtered = prev.filter(c => c.id !== id);
      if (currentConversationId === id) {
        if (filtered.length > 0) {
          setCurrentConversationId(filtered[0].id);
        } else {
          createNewConversation();
        }
      }
      return filtered;
    });
    toast({ title: 'Sohbet Silindi' });
  };

  const renameConversation = (id: string, title: string) => {
    setConversations(prev => prev.map(c => c.id === id ? { ...c, title } : c));
  };

  const useSuggestion = (suggestion: string) => {
    setInput(suggestion);
  };

  // Find last assistant message index for regenerate button
  const lastAssistantIndex = messages.length - 1 >= 0 && messages[messages.length - 1].role === 'assistant' 
    ? messages.length - 1 
    : -1;

  const sidebarContent = (
    <ChatSidebar
      conversations={conversations}
      currentConversationId={currentConversationId}
      useAdvancedAI={useAdvancedAI}
      onToggleAdvancedAI={() => setUseAdvancedAI(!useAdvancedAI)}
      onNewChat={createNewConversation}
      onSelectConversation={setCurrentConversationId}
      onDeleteConversation={deleteConversation}
      onRenameConversation={renameConversation}
      onClearChat={clearChat}
      onOpenSearch={() => setShowSearch(true)}
      onOpenFavorites={() => setShowFavorites(true)}
    />
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 flex-shrink-0">
        {sidebarContent}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <ChatHeader
          useAdvancedAI={useAdvancedAI}
          onOpenSearch={() => setShowSearch(true)}
          onOpenFavorites={() => setShowFavorites(true)}
          sidebar={sidebarContent}
        />

        {/* Messages Area */}
        {messages.length <= 1 ? (
          <WelcomeScreen onSuggestionClick={useSuggestion} />
        ) : (
          <ScrollArea className="flex-1">
            <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
              {messages.slice(1).map((message, idx) => (
                <ChatMessage
                  key={idx + 1}
                  message={message}
                  index={idx + 1}
                  isLastAssistant={idx + 1 === lastAssistantIndex}
                  isFavorite={isFavorite(message.content, message.timestamp)}
                  isSpeaking={isSpeaking}
                  copiedIndex={copiedIndex}
                  onCopy={handleCopyMessage}
                  onAddFavorite={handleAddFavorite}
                  onSpeak={handleSpeakMessage}
                  onFeedback={handleFeedback}
                  onReport={handleReportAbuse}
                />
              ))}

              {/* Typing Indicator */}
              {isTyping && <TypingIndicator />}

              <div ref={scrollRef} />
            </div>
          </ScrollArea>
        )}

        {/* Input Area */}
        <ChatInput
          input={input}
          setInput={setInput}
          isTyping={isTyping}
          isListening={isListening}
          autoSpeak={autoSpeak}
          sensitiveWarning={sensitiveWarning}
          onSubmit={handleSubmit}
          onVoiceInput={handleVoiceInput}
          onToggleAutoSpeak={() => setAutoSpeak(!autoSpeak)}
          onFileUpload={() => setShowFileUpload(true)}
        />
      </div>

      {/* Modals */}
      <FavoritesPanel isOpen={showFavorites} onClose={() => setShowFavorites(false)} />
      <SearchDialog isOpen={showSearch} onClose={() => setShowSearch(false)} messages={messages} />
      <FileUploadDialog
        open={showFileUpload}
        onOpenChange={setShowFileUpload}
        onFileProcessed={handleFileProcessed}
      />
      <AbuseReportDialog
        open={showAbuseReport}
        onOpenChange={(open) => {
          setShowAbuseReport(open);
          if (!open) setReportingMessage(null);
        }}
        messageContent={reportingMessage?.content || ''}
      />
    </div>
  );
};

export default Chat;
