import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MessageSquarePlus, Trash2, Search, Star, Settings, Info, LogOut, 
  Sparkles, Zap, HelpCircle, ChevronRight, MoreHorizontal, Pencil,
  MessageCircle, Clock, Pin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface Conversation {
  id: string;
  title: string;
  updatedAt: Date;
  pinned?: boolean;
}

interface ChatSidebarProps {
  conversations: Conversation[];
  currentConversationId: string | null;
  useAdvancedAI: boolean;
  onToggleAdvancedAI: () => void;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  onRenameConversation: (id: string, title: string) => void;
  onClearChat: () => void;
  onOpenSearch: () => void;
  onOpenFavorites: () => void;
}

const ChatSidebar = ({
  conversations,
  currentConversationId,
  useAdvancedAI,
  onToggleAdvancedAI,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  onRenameConversation,
  onClearChat,
  onOpenSearch,
  onOpenFavorites,
}: ChatSidebarProps) => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const filteredConversations = conversations.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedConversations = {
    today: filteredConversations.filter(c => {
      const today = new Date();
      const date = new Date(c.updatedAt);
      return date.toDateString() === today.toDateString();
    }),
    yesterday: filteredConversations.filter(c => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const date = new Date(c.updatedAt);
      return date.toDateString() === yesterday.toDateString();
    }),
    older: filteredConversations.filter(c => {
      const twoDaysAgo = new Date();
      twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
      const date = new Date(c.updatedAt);
      return date < twoDaysAgo;
    }),
  };

  const handleRename = (id: string) => {
    if (editTitle.trim()) {
      onRenameConversation(id, editTitle.trim());
    }
    setEditingId(null);
    setEditTitle('');
  };

  const startEditing = (conv: Conversation) => {
    setEditingId(conv.id);
    setEditTitle(conv.title);
  };

  const ConversationItem = ({ conv }: { conv: Conversation }) => (
    <div
      className={cn(
        "group relative flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200",
        currentConversationId === conv.id 
          ? "bg-primary/10 text-primary" 
          : "hover:bg-muted/50 text-foreground"
      )}
      onClick={() => onSelectConversation(conv.id)}
    >
      <MessageCircle className="h-4 w-4 flex-shrink-0 opacity-60" />
      
      {editingId === conv.id ? (
        <Input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={() => handleRename(conv.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleRename(conv.id);
            if (e.key === 'Escape') setEditingId(null);
          }}
          className="h-6 px-1 py-0 text-sm"
          autoFocus
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <span className="flex-1 text-sm truncate">{conv.title}</span>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => e.stopPropagation()}
          >
            <MoreHorizontal className="h-3.5 w-3.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem onClick={() => startEditing(conv)}>
            <Pencil className="h-3.5 w-3.5 mr-2" />
            Yeniden adlandır
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => onDeleteConversation(conv.id)}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5 mr-2" />
            Sil
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );

  const ConversationGroup = ({ title, convs }: { title: string; convs: Conversation[] }) => {
    if (convs.length === 0) return null;
    return (
      <div className="mb-4">
        <div className="flex items-center gap-2 px-3 mb-1">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</span>
        </div>
        <div className="space-y-0.5">
          {convs.map(conv => <ConversationItem key={conv.id} conv={conv} />)}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-full flex-col bg-sidebar border-r border-sidebar-border">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg">YanlikAI</h1>
            <p className="text-xs text-muted-foreground">Offline AI Asistanı</p>
          </div>
        </div>

        {/* New Chat Button */}
        <Button 
          onClick={onNewChat}
          className="w-full justify-start gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20"
          variant="outline"
        >
          <MessageSquarePlus className="h-4 w-4" />
          Yeni Sohbet
        </Button>
      </div>

      {/* AI Mode Toggle */}
      <div className="px-4 py-3 border-b border-sidebar-border">
        <button
          onClick={onToggleAdvancedAI}
          className={cn(
            "w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200",
            useAdvancedAI 
              ? "bg-primary/10 border border-primary/30" 
              : "bg-muted/50 border border-transparent hover:bg-muted"
          )}
        >
          <div className="flex items-center gap-2">
            <Zap className={cn("h-4 w-4", useAdvancedAI ? "text-primary" : "text-muted-foreground")} />
            <span className="text-sm font-medium">Gelişmiş AI</span>
          </div>
          <div className={cn(
            "w-9 h-5 rounded-full transition-colors relative",
            useAdvancedAI ? "bg-primary" : "bg-muted-foreground/30"
          )}>
            <div className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
              useAdvancedAI ? "translate-x-4" : "translate-x-0.5"
            )} />
          </div>
        </button>
        <p className="text-xs text-muted-foreground mt-2 px-1">
          {useAdvancedAI ? '81 il, hesap, kronometre, bilgi' : 'Temel cevaplar'}
        </p>
      </div>

      {/* Search */}
      <div className="px-4 py-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Sohbetlerde ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 bg-muted/50 border-0"
          />
        </div>
      </div>

      {/* Conversations List */}
      <ScrollArea className="flex-1 px-2">
        <div className="py-2">
          <ConversationGroup title="Bugün" convs={groupedConversations.today} />
          <ConversationGroup title="Dün" convs={groupedConversations.yesterday} />
          <ConversationGroup title="Daha Eski" convs={groupedConversations.older} />
          
          {filteredConversations.length === 0 && (
            <div className="text-center py-8">
              <MessageCircle className="h-8 w-8 mx-auto text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground">
                {searchQuery ? 'Sonuç bulunamadı' : 'Henüz sohbet yok'}
              </p>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Bottom Actions */}
      <div className="p-2 border-t border-sidebar-border space-y-0.5">
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 text-sm sidebar-item"
          onClick={onOpenSearch}
        >
          <Search className="mr-2 h-4 w-4" />
          Ara
          <span className="ml-auto text-xs text-muted-foreground">⌘K</span>
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 text-sm sidebar-item"
          onClick={onOpenFavorites}
        >
          <Star className="mr-2 h-4 w-4" />
          Favoriler
          <span className="ml-auto text-xs text-muted-foreground">⌘F</span>
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 text-sm sidebar-item"
          onClick={onClearChat}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Sohbeti Temizle
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 text-sm sidebar-item"
          onClick={() => navigate('/faq')}
        >
          <HelpCircle className="mr-2 h-4 w-4" />
          SSS
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 text-sm sidebar-item"
          onClick={() => navigate('/settings')}
        >
          <Settings className="mr-2 h-4 w-4" />
          Ayarlar
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 text-sm sidebar-item"
          onClick={() => navigate('/about')}
        >
          <Info className="mr-2 h-4 w-4" />
          Hakkında
        </Button>
        {user?.isAdmin && (
          <Button
            variant="ghost"
            className="w-full justify-start h-9 px-3 text-sm sidebar-item"
            onClick={() => navigate('/admin')}
          >
            <Settings className="mr-2 h-4 w-4" />
            Admin Panel
          </Button>
        )}
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 text-sm text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => {
            logout();
            navigate('/login');
          }}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Çıkış Yap
        </Button>
      </div>
    </div>
  );
};

export default ChatSidebar;
