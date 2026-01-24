import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, User, Trash2, Cookie, Shield, Download, Eye, Type, Accessibility, Database, AlertTriangle, Settings as SettingsIcon, Palette, Bell, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAccessibility } from '@/hooks/useAccessibility';
import { downloadExportData, clearAllUserData } from '@/lib/dataExport';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const Settings = () => {
  const navigate = useNavigate();
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();
  const { user, deleteAccount, logout } = useAuth();
  const { toast } = useToast();
  const { settings: accessibilitySettings, updateSetting: updateAccessibility, resetSettings: resetAccessibility } = useAccessibility();
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [cookieConsent, setCookieConsent] = useState<'accepted' | 'rejected' | null>(null);
  const [ipMasking, setIpMasking] = useState(true);
  const [anonymousMode, setAnonymousMode] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('yanlik_settings');
    if (stored) {
      const settings = JSON.parse(stored);
      setFontSize(settings.fontSize || 'medium');
      setNotifications(settings.notifications ?? true);
      setSoundEnabled(settings.soundEnabled ?? true);
      setAutoSave(settings.autoSave ?? true);
      setIpMasking(settings.ipMasking ?? true);
      setAnonymousMode(settings.anonymousMode ?? false);
    }
    
    const consent = localStorage.getItem('cookie-consent');
    setCookieConsent(consent as 'accepted' | 'rejected' | null);
  }, []);

  useEffect(() => {
    const settings = { fontSize, notifications, soundEnabled, autoSave, ipMasking, anonymousMode };
    localStorage.setItem('yanlik_settings', JSON.stringify(settings));
    
    const root = document.documentElement;
    if (fontSize === 'small') root.style.fontSize = '14px';
    else if (fontSize === 'large') root.style.fontSize = '18px';
    else root.style.fontSize = '16px';
  }, [fontSize, notifications, soundEnabled, autoSave, ipMasking, anonymousMode]);

  const handleExportData = async () => {
    if (!user) return;
    setIsExporting(true);
    try {
      await downloadExportData(user.id || 'anonymous', user.username);
      toast({
        title: "Veriler İndirildi",
        description: "Tüm verileriniz JSON dosyası olarak indirildi.",
      });
    } catch (error) {
      toast({
        title: "Hata",
        description: "Veri dışa aktarma başarısız oldu.",
        variant: "destructive",
      });
    }
    setIsExporting(false);
  };

  const handleClearAllData = async () => {
    setIsDeleting(true);
    try {
      await clearAllUserData();
      toast({
        title: "Veriler Silindi",
        description: "Tüm verileriniz kalıcı olarak silindi.",
      });
      setTimeout(() => {
        logout();
        navigate('/');
      }, 1500);
    } catch (error) {
      toast({
        title: "Hata",
        description: "Veri silme işlemi başarısız oldu.",
        variant: "destructive",
      });
    }
    setIsDeleting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <div className="relative z-10 p-4">
        <div className="mx-auto max-w-2xl">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/chat')} 
            className="mb-6 hover:bg-primary/10 transition-all duration-300 animate-fade-in"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Geri
          </Button>

          {/* Header */}
          <div className="flex items-center gap-4 mb-8 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-purple-600 flex items-center justify-center shadow-lg shadow-primary/25 animate-pulse-glow">
              <SettingsIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Ayarlar</h1>
              <p className="text-muted-foreground">Yanlik deneyiminizi özelleştirin</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Görünüm */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-scale-in hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-primary" />
                  Görünüm
                </CardTitle>
                <CardDescription>Uygulama görünümünü özelleştirin</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Tema</Label>
                  <RadioGroup value={theme} onValueChange={(value) => setTheme(value as any)} className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'light', label: '☀️ Açık' },
                      { value: 'dark', label: '🌙 Koyu' },
                      { value: 'auto', label: '🔄 Otomatik' },
                    ].map((option) => (
                      <Label
                        key={option.value}
                        htmlFor={option.value}
                        className={`flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          theme === option.value 
                            ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20' 
                            : 'border-border/50 hover:border-primary/50 hover:bg-primary/5'
                        }`}
                      >
                        <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                        <span className="text-sm font-medium">{option.label}</span>
                      </Label>
                    ))}
                  </RadioGroup>
                </div>

                <Separator className="bg-border/50" />

                <div className="space-y-3">
                  <Label className="text-sm font-medium">Renk Teması</Label>
                  <RadioGroup value={colorTheme} onValueChange={(value) => setColorTheme(value as any)} className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {[
                      { value: 'default', label: '💎 Varsayılan' },
                      { value: 'ocean', label: '🌊 Okyanus' },
                      { value: 'purple', label: '💜 Mor Rüya' },
                      { value: 'forest', label: '🌲 Orman' },
                      { value: 'sunset', label: '🌅 Gün Batımı' },
                      { value: 'rose', label: '🌹 Pembe' },
                      { value: 'midnight', label: '🌙 Gece Mavisi' },
                    ].map((option) => (
                      <Label
                        key={option.value}
                        htmlFor={`color-${option.value}`}
                        className={`flex items-center justify-center p-2.5 rounded-lg border-2 cursor-pointer transition-all duration-300 text-xs ${
                          colorTheme === option.value 
                            ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20' 
                            : 'border-border/50 hover:border-primary/50 hover:bg-primary/5'
                        }`}
                      >
                        <RadioGroupItem value={option.value} id={`color-${option.value}`} className="sr-only" />
                        <span>{option.label}</span>
                      </Label>
                    ))}
                  </RadioGroup>
                </div>

                <Separator className="bg-border/50" />

                <div className="space-y-3">
                  <Label className="text-sm font-medium">Yazı Boyutu</Label>
                  <RadioGroup value={fontSize} onValueChange={(value) => setFontSize(value as any)} className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'small', label: 'Küçük', size: 'text-xs' },
                      { value: 'medium', label: 'Orta', size: 'text-sm' },
                      { value: 'large', label: 'Büyük', size: 'text-base' },
                    ].map((option) => (
                      <Label
                        key={option.value}
                        htmlFor={`size-${option.value}`}
                        className={`flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          fontSize === option.value 
                            ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20' 
                            : 'border-border/50 hover:border-primary/50 hover:bg-primary/5'
                        }`}
                      >
                        <RadioGroupItem value={option.value} id={`size-${option.value}`} className="sr-only" />
                        <span className={`font-medium ${option.size}`}>{option.label}</span>
                      </Label>
                    ))}
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>

            {/* Erişilebilirlik */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-scale-in hover:shadow-2xl transition-all duration-300" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Accessibility className="w-5 h-5 text-primary" />
                  Erişilebilirlik
                </CardTitle>
                <CardDescription>Görme ve okuma kolaylıkları için ayarlar</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { id: 'highContrast', icon: Eye, label: 'Yüksek Kontrast', desc: 'Renk körleri için optimize edilmiş görünüm', value: accessibilitySettings.highContrast },
                  { id: 'dyslexicFont', icon: Type, label: 'Disleksi Fontu', desc: 'Disleksi olanlar için özel okunabilir yazı tipi', value: accessibilitySettings.dyslexicFont },
                  { id: 'reducedMotion', icon: Sparkles, label: 'Azaltılmış Hareket', desc: 'Animasyonları ve geçişleri azalt', value: accessibilitySettings.reducedMotion },
                  { id: 'largeText', icon: Type, label: 'Büyük Metin', desc: 'Tüm metinleri daha büyük göster', value: accessibilitySettings.largeText },
                ].map((item, idx) => (
                  <div key={item.id}>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
                      <div className="space-y-0.5">
                        <Label htmlFor={item.id} className="flex items-center gap-2 cursor-pointer">
                          <item.icon className="w-4 h-4 text-primary" />
                          {item.label}
                        </Label>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch
                        id={item.id}
                        checked={item.value}
                        onCheckedChange={(value) => updateAccessibility(item.id as any, value)}
                      />
                    </div>
                    {idx < 3 && <Separator className="bg-border/30 my-2" />}
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={resetAccessibility} className="w-full mt-4 hover:bg-primary/10 transition-all duration-300">
                  Erişilebilirlik Ayarlarını Sıfırla
                </Button>
              </CardContent>
            </Card>

            {/* Bildirimler */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-scale-in hover:shadow-2xl transition-all duration-300" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  Bildirimler
                </CardTitle>
                <CardDescription>Bildirim tercihlerinizi yönetin</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
                  <Label htmlFor="notifications" className="cursor-pointer">Bildirimleri Etkinleştir</Label>
                  <Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} />
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
                  <Label htmlFor="sound" className="cursor-pointer">Ses Bildirimleri</Label>
                  <Switch id="sound" checked={soundEnabled} onCheckedChange={setSoundEnabled} />
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
                  <Label htmlFor="autosave" className="cursor-pointer">Otomatik Kaydetme</Label>
                  <Switch id="autosave" checked={autoSave} onCheckedChange={setAutoSave} />
                </div>
              </CardContent>
            </Card>

            {/* Hesap Bilgileri */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-scale-in hover:shadow-2xl transition-all duration-300" style={{ animationDelay: '0.3s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Hesap Bilgileri
                </CardTitle>
                <CardDescription>Kullanıcı hesabı ve profil bilgileri</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-xl border border-primary/20 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Kullanıcı Adı:</span>
                    <span className="font-semibold text-primary">{user?.username}</span>
                  </div>
                  <Separator className="bg-border/30" />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Hesap Türü:</span>
                    <span className="font-semibold">{user?.isAdmin ? '👑 Admin' : '👤 Kullanıcı'}</span>
                  </div>
                </div>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full group hover:shadow-lg hover:shadow-destructive/25 transition-all duration-300">
                      <Trash2 className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                      Hesabı Sil
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Hesabınızı silmek istediğinizden emin misiniz?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Bu işlem geri alınamaz. Tüm verileriniz, sohbet geçmişiniz ve ayarlarınız kalıcı olarak silinecektir.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>İptal</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={async () => {
                          await deleteAccount();
                          toast({ title: "Hesap silindi", description: "Hesabınız başarıyla silindi." });
                          navigate('/');
                        }}
                        className="bg-destructive hover:bg-destructive/90"
                      >
                        Evet, Sil
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>

            {/* Çerez ve Gizlilik */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-scale-in hover:shadow-2xl transition-all duration-300" style={{ animationDelay: '0.4s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cookie className="w-5 h-5 text-primary" />
                  Çerez ve Gizlilik
                </CardTitle>
                <CardDescription>KVKK ve GDPR uyumlu çerez tercihleri</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-secondary/30 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Analitik Çerezleri</span>
                    </div>
                    <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                      cookieConsent === 'accepted' ? 'bg-green-500/20 text-green-500' : 
                      cookieConsent === 'rejected' ? 'bg-red-500/20 text-red-500' : 
                      'bg-muted text-muted-foreground'
                    }`}>
                      {cookieConsent === 'accepted' ? '✓ Kabul' : cookieConsent === 'rejected' ? '✕ Red' : '○ Belirsiz'}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Bu site, deneyiminizi geliştirmek için Google Analytics kullanmaktadır.
                  </p>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant={cookieConsent === 'accepted' ? 'default' : 'outline'}
                    className="flex-1 transition-all duration-300"
                    onClick={() => {
                      localStorage.setItem('cookie-consent', 'accepted');
                      setCookieConsent('accepted');
                      toast({ title: "Tercih Kaydedildi", description: "Analitik çerezleri etkinleştirildi." });
                      setTimeout(() => window.location.reload(), 500);
                    }}
                  >
                    Kabul Et
                  </Button>
                  <Button
                    variant={cookieConsent === 'rejected' ? 'destructive' : 'outline'}
                    className="flex-1 transition-all duration-300"
                    onClick={() => {
                      localStorage.setItem('cookie-consent', 'rejected');
                      setCookieConsent('rejected');
                      toast({ title: "Tercih Kaydedildi", description: "Analitik çerezleri devre dışı." });
                    }}
                  >
                    Reddet
                  </Button>
                </div>

                <Separator className="bg-border/30" />

                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
                  <div className="space-y-0.5">
                    <Label htmlFor="ipMasking" className="flex items-center gap-2 cursor-pointer">
                      <Shield className="w-4 h-4" />
                      IP Adresi Gizleme
                    </Label>
                    <p className="text-xs text-muted-foreground">IP adresiniz Analytics'e gönderilmez</p>
                  </div>
                  <Switch id="ipMasking" checked={ipMasking} onCheckedChange={setIpMasking} />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
                  <div className="space-y-0.5">
                    <Label htmlFor="anonymousMode" className="cursor-pointer">Anonim Analiz Modu</Label>
                    <p className="text-xs text-muted-foreground">Sadece teknik hata takibi</p>
                  </div>
                  <Switch id="anonymousMode" checked={anonymousMode} onCheckedChange={setAnonymousMode} />
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-muted-foreground hover:text-primary transition-all duration-300"
                  onClick={() => navigate('/privacy')}
                >
                  Gizlilik Politikasını Görüntüle →
                </Button>
              </CardContent>
            </Card>

            {/* KVKK/GDPR Veri Yönetimi */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-scale-in hover:shadow-2xl transition-all duration-300" style={{ animationDelay: '0.5s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  KVKK/GDPR Veri Yönetimi
                </CardTitle>
                <CardDescription>Kişisel verilerinizi yönetin ve dışa aktarın</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-primary/10 to-cyan-500/10 border border-primary/20 rounded-xl space-y-2">
                  <p className="text-sm font-medium flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    Veri Yerelliği Garantisi
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Tüm verileriniz yalnızca cihazınızda saklanır. Hiçbir veri bulutta depolanmaz.
                  </p>
                </div>

                <Button
                  variant="outline"
                  className="w-full hover:bg-primary/10 hover:border-primary transition-all duration-300 group"
                  onClick={handleExportData}
                  disabled={isExporting}
                >
                  <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                  {isExporting ? 'Dışa Aktarılıyor...' : 'Tüm Verilerimi İndir (JSON)'}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  KVKK Madde 11 ve GDPR Madde 20 kapsamında veri taşınabilirlik hakkınız
                </p>

                <Separator className="bg-border/30" />

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full group hover:shadow-lg hover:shadow-destructive/25 transition-all duration-300">
                      <AlertTriangle className="mr-2 h-4 w-4 group-hover:animate-pulse" />
                      Tüm Verileri Kalıcı Olarak Sil
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="flex items-center gap-2 text-destructive">
                        <AlertTriangle className="w-5 h-5" />
                        Kalıcı Silme Uyarısı
                      </AlertDialogTitle>
                      <AlertDialogDescription className="space-y-2">
                        <p>Bu işlem GERİ ALINAMAZ. Aşağıdaki veriler kalıcı olarak silinecektir:</p>
                        <ul className="list-disc list-inside text-sm space-y-1 ml-2">
                          <li>Tüm sohbet geçmişi</li>
                          <li>Favoriler ve kaydedilen mesajlar</li>
                          <li>Ayarlar ve tercihler</li>
                          <li>Oturum bilgileri</li>
                        </ul>
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>İptal</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleClearAllData}
                        disabled={isDeleting}
                        className="bg-destructive hover:bg-destructive/90"
                      >
                        {isDeleting ? 'Siliniyor...' : 'Evet, Tümünü Sil'}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <p className="text-xs text-muted-foreground text-center">
                  KVKK Madde 11 ve GDPR Madde 17 - Unutulma Hakkı
                </p>
              </CardContent>
            </Card>

            {/* Hızlı Linkler */}
            <Card className="bg-gradient-to-br from-primary/10 via-card/60 to-purple-500/10 backdrop-blur-xl border-primary/20 shadow-xl animate-scale-in" style={{ animationDelay: '0.6s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Hızlı Linkler
                </CardTitle>
                <CardDescription>Önemli sayfalara hızlı erişim</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                {[
                  { path: '/privacy', label: 'Gizlilik Politikası' },
                  { path: '/terms', label: 'Kullanım Şartları' },
                  { path: '/licenses', label: 'Açık Kaynak' },
                  { path: '/faq', label: 'SSS' },
                  { path: '/status', label: 'Sistem Durumu' },
                  { path: '/developer', label: 'Geliştirici' },
                ].map((link) => (
                  <Button
                    key={link.path}
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(link.path)}
                    className="hover:bg-primary/10 hover:border-primary hover:scale-105 transition-all duration-300"
                  >
                    {link.label}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;