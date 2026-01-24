import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Download, Smartphone, Monitor, Apple, Chrome, Share, Plus, CheckCircle, WifiOff, Zap, Sparkles } from 'lucide-react';
import { usePWA } from '@/hooks/usePWA';
import { useToast } from '@/hooks/use-toast';

const Install = () => {
  const navigate = useNavigate();
  const { isInstallable, isInstalled, isIOS, isStandalone, installApp } = usePWA();
  const { toast } = useToast();

  const handleInstall = async () => {
    const success = await installApp();
    if (success) {
      toast({
        title: 'Yükleme Başladı',
        description: 'Yanlik cihazınıza yükleniyor...',
      });
    } else {
      toast({
        title: 'Yükleme İptal Edildi',
        description: 'Uygulamayı daha sonra yükleyebilirsiniz.',
      });
    }
  };

  if (isStandalone || isInstalled) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 p-4">
          <div className="mx-auto max-w-2xl">
            <Button 
              variant="ghost" 
              onClick={() => navigate(-1)} 
              className="mb-6 hover:bg-primary/10 transition-all duration-300 animate-fade-in"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Geri
            </Button>

            <Card className="bg-gradient-to-br from-green-500/20 via-card/80 to-emerald-500/20 backdrop-blur-xl border-green-500/30 shadow-2xl animate-scale-in">
              <CardContent className="pt-8 pb-8">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-2xl shadow-green-500/30 animate-pulse-glow">
                    <CheckCircle className="w-12 h-12 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-green-500">Zaten Yüklü!</h2>
                    <p className="text-muted-foreground max-w-sm">
                      Yanlik uygulaması cihazınıza yüklenmiş durumda. 
                      Tüm özelliklerden yararlanabilirsiniz.
                    </p>
                  </div>
                  <Button 
                    onClick={() => navigate('/chat')}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg shadow-green-500/25 hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    <Sparkles className="mr-2 w-5 h-5" />
                    Sohbete Başla
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 p-4">
        <div className="mx-auto max-w-2xl">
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
              <Download className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Uygulamayı Yükle</h1>
              <p className="text-muted-foreground">Yanlik'i cihazınıza ekleyin</p>
            </div>
          </div>

          {/* Benefits */}
          <Card className="mb-6 bg-gradient-to-r from-primary/10 via-purple-500/10 to-cyan-500/10 border-primary/20 backdrop-blur-xl shadow-xl animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Neden Yüklemeliyim?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { icon: WifiOff, title: 'Çevrimdışı Çalışma', desc: 'İnternet olmadan da kullanın', gradient: 'from-blue-500 to-cyan-500' },
                { icon: Zap, title: 'Hızlı Erişim', desc: 'Ana ekrandan tek tıkla açın', gradient: 'from-yellow-500 to-orange-500' },
                { icon: Monitor, title: 'Tam Ekran Deneyim', desc: 'Tarayıcı çerçevesi olmadan', gradient: 'from-purple-500 to-pink-500' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300 group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium group-hover:text-primary transition-colors">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Install Options */}
          <div className="space-y-4">
            {/* Android / Chrome */}
            {isInstallable && (
              <Card className="bg-gradient-to-br from-green-500/20 via-card/80 to-emerald-500/20 border-green-500/30 backdrop-blur-xl shadow-xl animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-green-500">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Chrome className="w-5 h-5 text-white" />
                    </div>
                    Hemen Yükle
                  </CardTitle>
                  <CardDescription>Tek tıkla cihazınıza ekleyin</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    onClick={handleInstall} 
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg shadow-green-500/25 hover:shadow-xl hover:scale-[1.02] transition-all duration-300" 
                    size="lg"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Yanlik'i Yükle
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* iOS Instructions */}
            {isIOS && (
              <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                      <Apple className="w-5 h-5 text-white" />
                    </div>
                    iPhone / iPad için
                  </CardTitle>
                  <CardDescription>Safari üzerinden yükleyin</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { step: 1, title: 'Safari\'de açın', desc: 'Bu sayfayı Safari tarayıcısında açın' },
                    { step: 2, title: 'Paylaş butonuna dokunun', icon: Share },
                    { step: 3, title: '"Ana Ekrana Ekle" seçin', icon: Plus },
                    { step: 4, title: '"Ekle" butonuna dokunun', desc: 'Yanlik ana ekranınıza eklenecek' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center font-bold text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-medium flex items-center gap-2">
                          {item.title}
                          {item.icon && <item.icon className="w-4 h-4 text-muted-foreground" />}
                        </p>
                        {item.desc && <p className="text-sm text-muted-foreground">{item.desc}</p>}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Desktop / Other */}
            {!isInstallable && !isIOS && (
              <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Monitor className="w-5 h-5 text-white" />
                    </div>
                    Masaüstü / Diğer Tarayıcılar
                  </CardTitle>
                  <CardDescription>Tarayıcı menüsünden yükleyin</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { step: 1, title: 'Chrome veya Edge kullanın', desc: 'PWA destekleyen bir tarayıcı gerekli' },
                    { step: 2, title: 'Adres çubuğundaki yükle ikonuna tıklayın', desc: 'Veya menüden "Uygulamayı yükle" seçin' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center font-bold text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Android Manual */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  Android için Manuel Yükleme
                </CardTitle>
                <CardDescription>Chrome üzerinden yükleyin</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { step: 1, title: 'Chrome\'da açın', desc: 'Bu sayfayı Chrome\'da görüntüleyin' },
                  { step: 2, title: 'Menüyü açın (⋮)', desc: 'Sağ üst köşedeki üç noktaya dokunun' },
                  { step: 3, title: '"Ana ekrana ekle" seçin', desc: 'Yanlik cihazınıza yüklenecek' },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center font-bold text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                      {item.step}
                    </div>
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8 animate-fade-in">
            Yanlik tamamen ücretsizdir ve reklam içermez.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Install;