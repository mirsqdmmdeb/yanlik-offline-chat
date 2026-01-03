import { Bot, Sparkles } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const TypingIndicator = () => {
  return (
    <div className="flex gap-3 animate-slide-up-fade">
      {/* Avatar */}
      <Avatar className="w-8 h-8 flex-shrink-0 ring-2 ring-offset-2 ring-offset-background ring-accent/50">
        <AvatarFallback className="bg-gradient-to-br from-accent to-accent/80 text-primary-foreground">
          <Bot className="w-4 h-4" />
        </AvatarFallback>
      </Avatar>

      {/* Typing Bubble */}
      <div className="flex flex-col items-start">
        <span className="text-xs text-muted-foreground mb-1 px-1">YanlikAI</span>
        <div className="message-assistant px-5 py-4">
          <div className="flex items-center gap-3">
            {/* Animated Dots */}
            <div className="flex items-center gap-1.5">
              <div className="typing-dot animate-typing-dot" style={{ animationDelay: '0ms' }} />
              <div className="typing-dot animate-typing-dot" style={{ animationDelay: '200ms' }} />
              <div className="typing-dot animate-typing-dot" style={{ animationDelay: '400ms' }} />
            </div>
            
            {/* Text */}
            <span className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-primary animate-pulse" />
              Düşünüyorum...
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
