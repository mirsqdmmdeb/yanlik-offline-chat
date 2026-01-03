import { useRef, useEffect } from 'react';
import { Send, Mic, MicOff, AlertTriangle, Paperclip, Smile, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;
  isTyping: boolean;
  isListening: boolean;
  autoSpeak: boolean;
  sensitiveWarning: string | null;
  onSubmit: (e: React.FormEvent) => void;
  onVoiceInput: () => void;
  onToggleAutoSpeak: () => void;
  onFileUpload?: () => void;
}

const ChatInput = ({
  input,
  setInput,
  isTyping,
  isListening,
  autoSpeak,
  sensitiveWarning,
  onSubmit,
  onVoiceInput,
  onToggleAutoSpeak,
  onFileUpload,
}: ChatInputProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isTyping) {
      textareaRef.current?.focus();
    }
  }, [isTyping]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit(e);
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [input]);

  return (
    <div className="border-t border-border/40 glass-subtle">
      {/* Sensitive Data Warning */}
      {sensitiveWarning && (
        <div className="mx-4 mt-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-center gap-2 text-sm animate-fade-in">
          <AlertTriangle className="h-4 w-4 text-yellow-500 flex-shrink-0" />
          <span className="text-yellow-600 dark:text-yellow-400">{sensitiveWarning}</span>
        </div>
      )}

      <div className="p-4">
        <form onSubmit={onSubmit} className="max-w-4xl mx-auto">
          <div className={cn(
            "chat-input-container flex items-end gap-2 p-2",
            sensitiveWarning && "border-yellow-500/50"
          )}>
            {/* File Upload Button */}
            {onFileUpload && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-9 w-9 flex-shrink-0 rounded-lg hover:bg-muted"
                onClick={onFileUpload}
                title="Dosya yükle"
              >
                <Paperclip className="h-4 w-4 text-muted-foreground" />
              </Button>
            )}

            {/* Text Input */}
            <div className="flex-1 relative">
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Mesajınızı yazın... (Shift+Enter: yeni satır)"
                className="min-h-[44px] max-h-[200px] resize-none border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 py-3 pr-10 text-sm"
                disabled={isTyping}
                rows={1}
              />
            </div>

            {/* Voice Input Button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn(
                "h-9 w-9 flex-shrink-0 rounded-lg transition-all duration-200",
                isListening 
                  ? "bg-red-500/20 text-red-500 hover:bg-red-500/30 animate-pulse-ring" 
                  : "hover:bg-muted"
              )}
              onClick={onVoiceInput}
              title={isListening ? 'Kaydı durdur' : 'Sesli mesaj'}
            >
              {isListening ? (
                <MicOff className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>

            {/* Send Button */}
            <Button
              type="submit"
              size="icon"
              className={cn(
                "h-9 w-9 flex-shrink-0 rounded-lg transition-all duration-300",
                (!input.trim() || isTyping) 
                  ? "opacity-50 cursor-not-allowed" 
                  : "bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-glow"
              )}
              disabled={!input.trim() || isTyping}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>

          {/* Footer Info */}
          <div className="flex items-center justify-between mt-2 px-1">
            <p className="text-xs text-muted-foreground">
              Tamamen çevrimdışı çalışır • API gerektirmez • <span className="text-primary">mirsqdmmdevs</span> tarafından
            </p>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className={cn(
                "h-7 text-xs gap-1.5 rounded-full",
                autoSpeak ? "text-primary" : "text-muted-foreground"
              )}
              onClick={onToggleAutoSpeak}
            >
              <Volume2 className="h-3 w-3" />
              {autoSpeak ? 'Ses Açık' : 'Ses Kapalı'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatInput;
