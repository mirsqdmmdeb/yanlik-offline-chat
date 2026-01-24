import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Rocket, CheckCircle, Circle, Clock, Sparkles, Zap } from 'lucide-react';

interface RoadmapItem {
  version: string;
  title: string;
  status: 'completed' | 'in-progress' | 'planned' | 'future';
  date?: string;
  features: string[];
}

const ROADMAP: RoadmapItem[] = [
  {
    version: 'v0.1',
    title: 'Temel Arayüz',
    status: 'completed',
    date: 'Aralık 2024',
    features: [
      'Chat arayüzü ve temel tasarım',
      'Dark/Light tema desteği',
      'Responsive tasarım',
      'Temel navigasyon',
    ],
  },
  {
    version: 'v0.5',
    title: 'Gelişmiş Özellikler',
    status: 'completed',
    date: 'Ocak 2025',
    features: [
      'IndexedDB ile veri kalıcılığı',
      'Kullanıcı kimlik doğrulama',
      'Çoklu renk teması',
      'Klavye kısayolları',
      'Sesli giriş/çıkış',
    ],
  },
  {
    version: 'v1.0',
    title: 'GPT-6 Offline Engine',
    status: 'in-progress',
    date: 'Şubat 2025',
    features: [
      'Türkiye 81 il bilgi modülü',
      'Hesap makinesi entegrasyonu',
      'Kronometre/zamanlayıcı',
      'Motivasyon modülü',
      '400+ bilgi kategorisi',
      'Slash komut sistemi',
    ],
  },
  {
    version: 'v1.5',
    title: 'Hukuki & Güvenlik',
    status: 'in-progress',
    features: [
      'KVKK/GDPR uyumluluğu',
      'Veri dışa aktarma',
      'Hassas veri filtresi',
      'Yaş doğrulama',
      'Oturum zaman aşımı',
      'Kötüye kullanım bildirimi',
    ],
  },
  {
    version: 'v2.0',
    title: 'PWA & Offline',
    status: 'planned',
    features: [
      'Progressive Web App',
      'Service Workers',
      'Offline önbellekleme',
      'Push bildirimleri',
      'Ana ekrana ekleme',
    ],
  },
  {
    version: 'v2.5',
    title: 'Gelişmiş AI',
    status: 'planned',
    features: [
      'Bağlam farkındalığı iyileştirme',
      'Çok turlu konuşma hafızası',
      'Duygu analizi',
      'Kişiselleştirilmiş yanıtlar',
      'Kod çalıştırma sandbox',
    ],
  },
  {
    version: 'v3.0',
    title: 'Topluluk & Sosyal',
    status: 'future',
    features: [
      'Prompt paylaşım platformu',
      'Topluluk şablonları',
      'Sosyal medya entegrasyonu',
      'Çok kullanıcılı sohbet',
      'Plugin sistemi',
    ],
  },
];

const Roadmap = () => {
  const navigate = useNavigate();

  const getStatusIcon = (status: RoadmapItem['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-yellow-500 animate-pulse" />;
      case 'planned':
        return <Circle className="w-5 h-5 text-blue-500" />;
      case 'future':
        return <Sparkles className="w-5 h-5 text-purple-500" />;
    }
  };

  const getStatusText = (status: RoadmapItem['status']) => {
    switch (status) {
      case 'completed':
        return 'Tamamlandı';
      case 'in-progress':
        return 'Geliştiriliyor';
      case 'planned':
        return 'Planlandı';
      case 'future':
        return 'Gelecek';
    }
  };

  const getStatusColor = (status: RoadmapItem['status']) => {
    switch (status) {
      case 'completed':
        return 'from-green-500 to-emerald-500';
      case 'in-progress':
        return 'from-yellow-500 to-orange-500';
      case 'planned':
        return 'from-blue-500 to-cyan-500';
      case 'future':
        return 'from-purple-500 to-pink-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <div className="relative z-10 p-4">
        <div className="mx-auto max-w-4xl">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)} 
            className="mb-6 hover:bg-primary/10 transition-all duration-300 animate-fade-in"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Geri
          </Button>

          {/* Header */}
          <div className="flex items-center gap-4 mb-8 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-purple-600 flex items-center justify-center shadow-lg shadow-primary/25 animate-pulse-glow">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Yol Haritası</h1>
              <p className="text-muted-foreground">Yanlik'in gelişim planı</p>
            </div>
          </div>

          {/* Legend */}
          <Card className="mb-8 bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-scale-in">
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-4 justify-center">
                {(['completed', 'in-progress', 'planned', 'future'] as const).map((status) => (
                  <div 
                    key={status} 
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 hover:bg-secondary/50 transition-all duration-300"
                  >
                    {getStatusIcon(status)}
                    <span className="text-sm font-medium">{getStatusText(status)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[35px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-yellow-500 to-purple-500 hidden md:block opacity-30" />

            <div className="space-y-6">
              {ROADMAP.map((item, idx) => (
                <Card 
                  key={item.version}
                  className={`bg-card/60 backdrop-blur-xl border-border/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 animate-fade-in ${
                    item.status === 'in-progress' ? 'ring-2 ring-yellow-500/50 shadow-yellow-500/20' : ''
                  }`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-4">
                      {/* Version badge */}
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getStatusColor(item.status)} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                        <span className="text-white font-bold text-sm">{item.version}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <CardTitle className="text-xl">{item.title}</CardTitle>
                          <div className="flex items-center gap-2">
                            {item.date && (
                              <span className="text-xs text-muted-foreground px-2 py-1 bg-secondary/50 rounded-full">{item.date}</span>
                            )}
                            <div className="flex items-center gap-1 px-2 py-1 bg-secondary/50 rounded-full">
                              {getStatusIcon(item.status)}
                              <span className="text-xs font-medium">{getStatusText(item.status)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid gap-2 md:grid-cols-2">
                      {item.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-center gap-2 text-sm text-muted-foreground group">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getStatusColor(item.status)} group-hover:scale-150 transition-transform`} />
                          <span className="group-hover:text-foreground transition-colors">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <Card className="mt-8 bg-gradient-to-r from-primary/10 via-purple-500/10 to-cyan-500/10 border-primary/20 backdrop-blur-xl shadow-xl animate-fade-in">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Bu yol haritası aktif olarak güncellenmektedir
                  </p>
                </div>
                <Button 
                  variant="outline"
                  onClick={() => navigate('/chat')}
                  className="hover:bg-primary/10 hover:border-primary transition-all duration-300"
                >
                  Önerilerinizi Yanlik'e Yazın
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;