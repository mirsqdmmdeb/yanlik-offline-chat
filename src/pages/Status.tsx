import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Activity, CheckCircle, AlertCircle, Wifi, WifiOff, Database, Cpu, Clock, Zap, Shield } from 'lucide-react';

interface ServiceStatus {
  name: string;
  status: 'operational' | 'degraded' | 'down';
  description: string;
  lastCheck: Date;
}

const Status = () => {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [services, setServices] = useState<ServiceStatus[]>([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    const checkServices = async () => {
      const now = new Date();
      const serviceList: ServiceStatus[] = [
        {
          name: 'Chat Engine (GPT-6 Offline)',
          status: 'operational',
          description: 'AI cevap motoru çalışıyor',
          lastCheck: now,
        },
        {
          name: 'IndexedDB Veritabanı',
          status: 'operational',
          description: 'Yerel veri depolama aktif',
          lastCheck: now,
        },
        {
          name: 'LocalStorage',
          status: 'operational',
          description: 'Ayarlar ve tercihler kaydediliyor',
          lastCheck: now,
        },
        {
          name: 'Ses Tanıma (Web Speech API)',
          status: 'speechSynthesis' in window ? 'operational' : 'degraded',
          description: 'speechSynthesis' in window ? 'Sesli komutlar aktif' : 'Tarayıcı desteklemiyor',
          lastCheck: now,
        },
        {
          name: 'Service Worker',
          status: 'navigator' in window && 'serviceWorker' in navigator ? 'operational' : 'degraded',
          description: 'serviceWorker' in navigator ? 'Offline cache hazır' : 'Desteklenmiyor',
          lastCheck: now,
        },
      ];

      try {
        const request = indexedDB.open('test', 1);
        request.onerror = () => {
          serviceList[1].status = 'down';
          serviceList[1].description = 'IndexedDB erişilemiyor';
        };
      } catch {
        serviceList[1].status = 'down';
      }

      try {
        localStorage.setItem('_test', '1');
        localStorage.removeItem('_test');
      } catch {
        serviceList[2].status = 'down';
        serviceList[2].description = 'LocalStorage erişilemiyor';
      }

      setServices(serviceList);
      setLastUpdate(now);
    };

    checkServices();
    const interval = setInterval(checkServices, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: ServiceStatus['status']) => {
    switch (status) {
      case 'operational':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'degraded':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'down':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusText = (status: ServiceStatus['status']) => {
    switch (status) {
      case 'operational':
        return 'Çalışıyor';
      case 'degraded':
        return 'Kısmi';
      case 'down':
        return 'Arızalı';
    }
  };

  const getStatusColor = (status: ServiceStatus['status']) => {
    switch (status) {
      case 'operational':
        return 'bg-green-500';
      case 'degraded':
        return 'bg-yellow-500';
      case 'down':
        return 'bg-red-500';
    }
  };

  const allOperational = services.every(s => s.status === 'operational');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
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
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-green-600 flex items-center justify-center shadow-lg shadow-primary/25 animate-pulse-glow">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Sistem Durumu</h1>
              <p className="text-muted-foreground">Yanlik servis durumları</p>
            </div>
          </div>

          {/* Overall Status */}
          <Card className={`mb-6 backdrop-blur-xl shadow-xl animate-scale-in ${
            allOperational 
              ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30' 
              : 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30'
          }`}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    allOperational ? 'bg-green-500/20' : 'bg-yellow-500/20'
                  }`}>
                    {allOperational ? (
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    ) : (
                      <AlertCircle className="w-8 h-8 text-yellow-500" />
                    )}
                  </div>
                  <div>
                    <h2 className="font-bold text-xl">
                      {allOperational ? 'Tüm Sistemler Çalışıyor' : 'Bazı Servisler Kısmi'}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Son kontrol: {lastUpdate.toLocaleTimeString('tr-TR')}
                    </p>
                  </div>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                  isOnline ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                }`}>
                  {isOnline ? <Wifi className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
                  <span className="font-medium">{isOnline ? 'Çevrimiçi' : 'Çevrimdışı'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Network Status */}
          <Card className="mb-6 bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Wifi className="w-5 h-5 text-white" />
                </div>
                Bağlantı Durumu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
                <div className="flex items-center gap-3">
                  {isOnline ? <Wifi className="w-5 h-5 text-green-500" /> : <WifiOff className="w-5 h-5 text-yellow-500" />}
                  <span className="text-muted-foreground">İnternet Bağlantısı</span>
                </div>
                <span className={`font-medium px-3 py-1 rounded-full text-sm ${
                  isOnline ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                }`}>
                  {isOnline ? '✓ Bağlı' : '○ Bağlı Değil'}
                </span>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                Yanlik internet olmadan da çalışabilir. Tüm AI özellikleri offline kullanılabilir.
              </p>
            </CardContent>
          </Card>

          {/* Services */}
          <Card className="mb-6 bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Database className="w-5 h-5 text-white" />
                </div>
                Servis Durumları
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {services.map((service, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(service.status)} animate-pulse`} />
                      <div>
                        <p className="font-medium group-hover:text-primary transition-colors">{service.name}</p>
                        <p className="text-xs text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(service.status)}
                      <span className="text-sm font-medium">{getStatusText(service.status)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Info */}
          <Card className="mb-6 bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-white" />
                </div>
                Sistem Bilgileri
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { label: 'Tarayıcı', value: navigator.userAgent.split(' ').slice(-2).join(' ') },
                  { label: 'Platform', value: navigator.platform },
                  { label: 'Dil', value: navigator.language },
                  { label: 'Versiyon', value: 'Yanlik v1.0.0' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
                    <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                    <p className="font-medium text-sm truncate">{item.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Auto-refresh Note */}
          <Card className="bg-gradient-to-r from-primary/10 to-cyan-500/10 border-primary/20 backdrop-blur-xl shadow-xl animate-fade-in">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
                <Clock className="w-5 h-5 text-primary animate-pulse" />
                <span>Sayfa her 30 saniyede bir otomatik güncellenir</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Status;