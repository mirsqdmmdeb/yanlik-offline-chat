import { Sparkles, MessageSquare, Code2, Calculator, MapPin, Lightbulb, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomeScreenProps {
  onSuggestionClick: (suggestion: string) => void;
}

const suggestions = [
  { icon: MapPin, text: 'İstanbul hakkında bilgi ver', color: 'text-blue-500' },
  { icon: Clock, text: 'Saat kaç?', color: 'text-green-500' },
  { icon: Calculator, text: '1500 TL 3 kişiye bölünürse?', color: 'text-orange-500' },
  { icon: Lightbulb, text: 'Motivasyon ver', color: 'text-yellow-500' },
  { icon: Code2, text: 'JavaScript closure açıkla', color: 'text-purple-500' },
  { icon: MessageSquare, text: 'Ne yapabilirsin?', color: 'text-pink-500' },
];

const WelcomeScreen = ({ onSuggestionClick }: WelcomeScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-8 welcome-gradient animate-fade-in">
      {/* Logo */}
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center shadow-glow animate-float">
          <Sparkles className="w-10 h-10 text-primary-foreground" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-background flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
      </div>

      {/* Title */}
      <h1 className="font-display text-3xl md:text-4xl font-bold text-center mb-2 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
        YanlikAI'ye Hoş Geldiniz
      </h1>
      <p className="text-muted-foreground text-center max-w-md mb-8">
        Tamamen offline çalışan gelişmiş yapay zeka asistanınız.
        Cloud yok, API yok — gizliliğiniz korunuyor.
      </p>

      {/* Features */}
      <div className="grid grid-cols-3 gap-4 mb-8 text-center max-w-md">
        <div className="p-3 rounded-xl bg-card/50 border border-border/50">
          <div className="text-2xl mb-1">🇹🇷</div>
          <span className="text-xs text-muted-foreground">81 İl Bilgisi</span>
        </div>
        <div className="p-3 rounded-xl bg-card/50 border border-border/50">
          <div className="text-2xl mb-1">🧮</div>
          <span className="text-xs text-muted-foreground">Hesaplama</span>
        </div>
        <div className="p-3 rounded-xl bg-card/50 border border-border/50">
          <div className="text-2xl mb-1">💻</div>
          <span className="text-xs text-muted-foreground">Kod Yardımı</span>
        </div>
      </div>

      {/* Suggestions */}
      <div className="w-full max-w-2xl">
        <p className="text-sm text-muted-foreground text-center mb-3">Bir şey sormayı deneyin:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {suggestions.map((suggestion, idx) => (
            <Button
              key={idx}
              variant="outline"
              className="justify-start gap-3 h-auto py-3 px-4 text-left hover:bg-primary/5 hover:border-primary/30 transition-all duration-200 group"
              onClick={() => onSuggestionClick(suggestion.text)}
            >
              <suggestion.icon className={`h-4 w-4 ${suggestion.color} group-hover:scale-110 transition-transform`} />
              <span className="text-sm truncate">{suggestion.text}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Creator */}
      <p className="mt-8 text-xs text-muted-foreground">
        Üretici: <span className="text-primary font-medium">mirsqdmmdevs</span>
      </p>
    </div>
  );
};

export default WelcomeScreen;
