import { Sparkles, Menu, Search, Star, Settings, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeSelector } from '@/components/ThemeSelector';

interface ChatHeaderProps {
  useAdvancedAI: boolean;
  onOpenSearch: () => void;
  onOpenFavorites: () => void;
  sidebar: React.ReactNode;
}

const ChatHeader = ({ useAdvancedAI, onOpenSearch, onOpenFavorites, sidebar }: ChatHeaderProps) => {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 glass-subtle">
      <div className="flex items-center justify-between px-4 h-16">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="Menüyü aç">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0 border-r border-border/50">
              {sidebar}
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display font-bold text-lg tracking-tight">YanlikAI</h1>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                {useAdvancedAI && <Zap className="h-3 w-3 text-primary" />}
                <span>{useAdvancedAI ? 'Gelişmiş Offline AI' : 'Temel Mod'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onOpenSearch}
            className="h-9 w-9 hidden sm:flex"
            aria-label="Ara"
          >
            <Search className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onOpenFavorites}
            className="h-9 w-9 hidden sm:flex"
            aria-label="Favoriler"
          >
            <Star className="h-4 w-4" />
          </Button>
          <ThemeSelector />
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;
