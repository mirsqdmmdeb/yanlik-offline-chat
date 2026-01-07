import { useState, memo } from 'react';
import { User, Bot, Copy, Check, Star, Volume2, VolumeX, ThumbsUp, ThumbsDown, Flag, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MessageRenderer } from '@/components/MessageRenderer';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  feedback?: 'positive' | 'negative';
}

interface ChatMessageProps {
  message: Message;
  index: number;
  isLastAssistant?: boolean;
  isFavorite: boolean;
  isSpeaking: boolean;
  copiedIndex: number | null;
  onCopy: (content: string, index: number) => void;
  onAddFavorite: (message: Message) => void;
  onSpeak: (content: string) => void;
  onFeedback: (index: number, feedback: 'positive' | 'negative') => void;
  onReport: (message: Message) => void;
  onRegenerate?: () => void;
}

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
};

// Performance Optimization: Use React.memo to prevent re-renders when parent state (e.g. chat input) changes
// but the message props remain the same. This significantly improves typing performance.
const ChatMessage = memo(({
  message,
  index,
  isLastAssistant,
  isFavorite,
  isSpeaking,
  copiedIndex,
  onCopy,
  onAddFavorite,
  onSpeak,
  onFeedback,
  onReport,
  onRegenerate,
}: ChatMessageProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const isUser = message.role === 'user';

  return (
    <div
      className={cn(
        "group flex gap-3 animate-slide-up-fade",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Avatar */}
      <Avatar className={cn(
        "w-8 h-8 flex-shrink-0 ring-2 ring-offset-2 ring-offset-background transition-all duration-300",
        isUser 
          ? "ring-primary/50" 
          : "ring-accent/50"
      )}>
        <AvatarFallback className={cn(
          "text-primary-foreground",
          isUser 
            ? "bg-gradient-to-br from-primary to-primary/80" 
            : "bg-gradient-to-br from-accent to-accent/80"
        )}>
          {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
        </AvatarFallback>
      </Avatar>

      {/* Message Content */}
      <div className={cn("flex flex-col max-w-[85%] md:max-w-[75%]", isUser ? "items-end" : "items-start")}>
        {/* Sender Label */}
        <span className={cn(
          "text-xs text-muted-foreground mb-1 px-1",
          isUser ? "text-right" : "text-left"
        )}>
          {isUser ? 'Sen' : 'YanlikAI'}
        </span>

        {/* Message Bubble */}
        <div className={cn(
          "relative px-4 py-3 transition-all duration-200",
          isUser ? "message-user" : "message-assistant"
        )}>
          {isUser ? (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          ) : (
            <MessageRenderer content={message.content} />
          )}
        </div>

        {/* Actions Bar */}
        <div className={cn(
          "flex items-center gap-1 mt-1.5 transition-all duration-200",
          isHovered || isSpeaking ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        )}>
          {/* Timestamp */}
          <span className="text-[10px] text-muted-foreground mr-2">
            {formatTime(message.timestamp)}
          </span>

          {/* Copy Button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 rounded-md hover:bg-muted"
            onClick={() => onCopy(message.content, index)}
            title="Kopyala"
          >
            {copiedIndex === index ? (
              <Check className="h-3 w-3 text-green-500" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </Button>

          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 rounded-md hover:bg-muted"
            onClick={() => onAddFavorite(message)}
            title="Favorilere ekle"
          >
            <Star className={cn(
              "h-3 w-3",
              isFavorite && "fill-yellow-500 text-yellow-500"
            )} />
          </Button>

          {/* Assistant-only actions */}
          {!isUser && (
            <>
              {/* Speak Button */}
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-md hover:bg-muted"
                onClick={() => onSpeak(message.content)}
                title={isSpeaking ? 'Durdur' : 'Sesli oku'}
              >
                {isSpeaking ? (
                  <VolumeX className="h-3 w-3 text-primary" />
                ) : (
                  <Volume2 className="h-3 w-3" />
                )}
              </Button>

              {/* Feedback Buttons */}
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-6 w-6 rounded-md hover:bg-green-500/10",
                  message.feedback === 'positive' && "text-green-500"
                )}
                onClick={() => onFeedback(index, 'positive')}
                title="Faydalı"
              >
                <ThumbsUp className={cn(
                  "h-3 w-3",
                  message.feedback === 'positive' && "fill-current"
                )} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-6 w-6 rounded-md hover:bg-red-500/10",
                  message.feedback === 'negative' && "text-red-500"
                )}
                onClick={() => onFeedback(index, 'negative')}
                title="Faydasız"
              >
                <ThumbsDown className={cn(
                  "h-3 w-3",
                  message.feedback === 'negative' && "fill-current"
                )} />
              </Button>

              {/* Regenerate (only for last assistant message) */}
              {isLastAssistant && onRegenerate && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 rounded-md hover:bg-muted"
                  onClick={onRegenerate}
                  title="Yeniden oluştur"
                >
                  <RotateCcw className="h-3 w-3" />
                </Button>
              )}

              {/* Report Button */}
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-md hover:bg-destructive/10"
                onClick={() => onReport(message)}
                title="Sorun bildir"
              >
                <Flag className="h-3 w-3" />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
});

ChatMessage.displayName = 'ChatMessage';

export default ChatMessage;
