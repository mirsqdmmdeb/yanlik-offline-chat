import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Sparkles, Zap, Shield, Globe, ArrowRight, Star, Bot, FileText, MessageSquare, Download, Code, Cpu } from 'lucide-react';
import { usePWA } from '@/hooks/usePWA';

const Index = () => {
  const navigate = useNavigate();
  const { isInstallable, isInstalled, installApp } = usePWA();

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Premium Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Deep gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
        
        {/* Animated orbs */}
        <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/15 rounded-full blur-[150px] animate-float opacity-60" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[700px] h-[700px] bg-purple-500/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] animate-pulse-glow" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />
        
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border/50 glass-subtle">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              YanlikAI
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            {isInstallable && !isInstalled && (
              <Button
                variant="outline"
                size="sm"
                onClick={installApp}
                className="hidden sm:flex gap-2 border-primary/30 hover:bg-primary/10"
              >
                <Download className="w-4 h-4" />
                Yükle
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/about')}
              className="hidden sm:flex"
            >
              Hakkında
            </Button>
            <Button
              onClick={() => navigate('/login')}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-lg shadow-primary/20"
            >
              Başla
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 animate-scale-in">
              <Sparkles className="w-4 h-4 text-primary animate-pulse-glow" />
              <span className="text-sm font-medium text-primary">Yeni Nesil Yapay Zeka</span>
              <span className="px-2 py-0.5 rounded-full bg-primary/20 text-xs font-bold text-primary">v2.0</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight animate-fade-in-up">
              <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                YanlikAI
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Tarayıcınızda çalışan{' '}
              <span className="text-primary font-semibold">güçlü yapay zeka asistanı</span>
              <br />
              API yok, Cloud yok, tamamen çevrimdışı!
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              {[
                { icon: Bot, value: '400+', label: 'Konu Bilgisi' },
                { icon: Zap, value: '<1s', label: 'Yanıt Süresi' },
                { icon: Shield, value: '100%', label: 'Çevrimdışı' },
              ].map((stat, idx) => (
                <div key={idx} className="flex items-center gap-3 px-4 py-2 rounded-xl glass">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="text-lg font-bold">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
                onClick={() => navigate('/login')}
              >
                <Sparkles className="mr-2 w-5 h-5" />
                Hemen Başla
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 border-2 border-border/50 hover:bg-primary/5 transition-all duration-300 hover:scale-105"
                onClick={() => navigate('/about')}
              >
                Daha Fazla Bilgi
              </Button>
            </div>

            {/* Created by */}
            <p className="text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.4s' }}>
              by <span className="font-semibold text-primary">mirsqdmmdevs</span>
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Öne Çıkan Özellikler</h2>
            <p className="text-xl text-muted-foreground">YanlikAI'yı özel kılan nedir?</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Bot,
                title: 'Gelişmiş AI Motor',
                description: 'GPT-6 seviyesinde yerel AI motoru ile akıllı yanıtlar',
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                icon: FileText,
                title: 'PDF & Dosya Okuma',
                description: 'PDF, TXT ve kod dosyalarını yükleyip analiz edin',
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                icon: MessageSquare,
                title: 'Çoklu Sohbet',
                description: 'Farklı konularda ayrı sohbetler oluşturun',
                gradient: 'from-green-500 to-emerald-500'
              },
              {
                icon: Download,
                title: 'PWA Desteği',
                description: 'Telefona yükleyin, uygulama gibi kullanın',
                gradient: 'from-orange-500 to-amber-500'
              },
              {
                icon: Code,
                title: 'Kod Desteği',
                description: 'Syntax highlighting ile kod blokları',
                gradient: 'from-red-500 to-rose-500'
              },
              {
                icon: Cpu,
                title: '100% Çevrimdışı',
                description: 'İnternet gerekmez, verileriniz sizde kalır',
                gradient: 'from-indigo-500 to-violet-500'
              },
            ].map((feature, idx) => (
              <Card 
                key={idx}
                className="group p-6 glass border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-300 cursor-pointer animate-scale-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <Card className="relative overflow-hidden glass border-primary/20">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
            <div className="relative p-12 md:p-16 text-center space-y-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-accent mb-4 shadow-lg shadow-primary/30">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Hazır mısınız?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                YanlikAI ile konuşmaya başlayın ve yapay zekanın gücünü deneyimleyin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
                  onClick={() => navigate('/login')}
                >
                  Ücretsiz Başla
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                {isInstallable && !isInstalled && (
                  <Button 
                    size="lg"
                    variant="outline"
                    className="text-lg px-8 py-6 border-2 hover:bg-primary/5"
                    onClick={installApp}
                  >
                    <Download className="mr-2 w-5 h-5" />
                    Uygulamayı Yükle
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border/50 py-12">
        <div className="container mx-auto px-4">
          {/* Footer Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Ürün</h4>
              <div className="space-y-3 text-sm">
                <button onClick={() => navigate('/login')} className="block text-muted-foreground hover:text-primary transition-colors">Başla</button>
                <button onClick={() => navigate('/about')} className="block text-muted-foreground hover:text-primary transition-colors">Hakkında</button>
                <button onClick={() => navigate('/roadmap')} className="block text-muted-foreground hover:text-primary transition-colors">Yol Haritası</button>
                <button onClick={() => navigate('/status')} className="block text-muted-foreground hover:text-primary transition-colors">Sistem Durumu</button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Destek</h4>
              <div className="space-y-3 text-sm">
                <button onClick={() => navigate('/faq')} className="block text-muted-foreground hover:text-primary transition-colors">SSS</button>
                <button onClick={() => navigate('/developer')} className="block text-muted-foreground hover:text-primary transition-colors">Geliştirici</button>
                <button onClick={() => navigate('/install')} className="block text-muted-foreground hover:text-primary transition-colors">PWA Kurulum</button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Yasal</h4>
              <div className="space-y-3 text-sm">
                <button onClick={() => navigate('/privacy')} className="block text-muted-foreground hover:text-primary transition-colors">Gizlilik & KVKK</button>
                <button onClick={() => navigate('/terms')} className="block text-muted-foreground hover:text-primary transition-colors">Kullanım Şartları</button>
                <button onClick={() => navigate('/licenses')} className="block text-muted-foreground hover:text-primary transition-colors">Açık Kaynak</button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Sosyal</h4>
              <div className="space-y-3 text-sm">
                <a href="https://instagram.com/mirsqdmmdevs" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-primary transition-colors">Instagram</a>
                <a href="https://github.com/mirsqdmmdeb" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-primary transition-colors">GitHub</a>
              </div>
            </div>
          </div>

          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-muted-foreground">
                © 2025 YanlikAI · Created by <span className="font-semibold text-primary">mirsqdmmdevs</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground/70">
              Bu site öğrenme amaçlıdır. Finansal veya tıbbi tavsiye değildir.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
