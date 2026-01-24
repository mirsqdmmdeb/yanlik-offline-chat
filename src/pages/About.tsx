import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Sparkles, Code, Heart, Zap, Globe, Shield, Rocket, Star } from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse-glow" />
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

          <div className="space-y-6">
            {/* Hero Card */}
            <Card className="bg-gradient-to-br from-primary/20 via-card/80 to-purple-500/20 backdrop-blur-xl border-primary/30 shadow-2xl animate-scale-in overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 animate-pulse-glow" />
              <CardHeader className="text-center space-y-6 pb-8 relative">
                <div className="mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br from-primary via-primary/80 to-purple-600 flex items-center justify-center shadow-2xl shadow-primary/30 animate-pulse-glow">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-5xl font-bold bg-gradient-to-r from-primary via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                    Yanlik
                  </CardTitle>
                  <CardDescription className="text-lg text-muted-foreground">
                    Türkçe Odaklı Yapay Zeka Asistanı
                  </CardDescription>
                </div>
                <div className="flex justify-center gap-2">
                  {['Offline', 'Güvenli', 'Hızlı'].map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium border border-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardHeader>
            </Card>

            {/* Main Content */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl animate-fade-in hover:shadow-2xl transition-all duration-300" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  Yanlik Nedir?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Yanlik, Türkçeye özel olarak optimize edilmiş, modern ve güçlü bir yapay zeka asistanıdır.
                  Kullanıcı deneyimini ön planda tutarak tasarlandı.
                </p>
                <p>
                  <span className="font-semibold text-primary">mirsqdmmdevs</span> tarafından geliştirilen Yanlik,
                  doğal dil işleme teknolojileri kullanarak size en iyi yanıtları sunmayı hedefler.
                </p>
              </CardContent>
            </Card>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  icon: Code,
                  title: 'Modern Teknoloji',
                  description: 'React, TypeScript ve modern web teknolojileri ile geliştirildi.',
                  gradient: 'from-blue-500 to-cyan-500',
                  delay: '0.2s'
                },
                {
                  icon: Zap,
                  title: 'Hızlı ve Verimli',
                  description: 'Optimize edilmiş performans ile anında yanıt alın.',
                  gradient: 'from-yellow-500 to-orange-500',
                  delay: '0.3s'
                },
                {
                  icon: Globe,
                  title: 'Türkçe Odaklı',
                  description: 'Türkçeye özel olarak optimize edilmiş dil modeli.',
                  gradient: 'from-green-500 to-emerald-500',
                  delay: '0.4s'
                },
                {
                  icon: Shield,
                  title: 'Güvenli',
                  description: 'Verileriniz güvende, gizliliğiniz korunur.',
                  gradient: 'from-purple-500 to-pink-500',
                  delay: '0.5s'
                },
              ].map((feature, idx) => (
                <Card 
                  key={idx}
                  className="bg-card/60 backdrop-blur-xl border-border/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group animate-scale-in"
                  style={{ animationDelay: feature.delay }}
                >
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-2 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Creator Info */}
            <Card className="bg-gradient-to-br from-primary/10 via-card/60 to-purple-500/10 backdrop-blur-xl border-primary/20 shadow-xl animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  Geliştirici
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  Yanlik, <span className="font-bold text-primary text-xl">mirsqdmmdevs</span> tarafından geliştirilmiştir.
                </p>
                <p className="text-sm text-muted-foreground">
                  Modern web teknolojileri ve yapay zeka alanında uzmanlaşmış bir geliştirici.
                </p>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-gradient-to-r from-primary/20 via-purple-500/20 to-cyan-500/20 border-primary/30 backdrop-blur-xl shadow-xl animate-fade-in overflow-hidden" style={{ animationDelay: '0.7s' }}>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 animate-pulse-glow" />
              <CardContent className="pt-8 pb-8 text-center space-y-6 relative">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/30 animate-pulse-glow">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Yanlik ile Konuşmaya Başlayın</h3>
                  <p className="text-muted-foreground">
                    Modern AI asistanınız sizi bekliyor
                  </p>
                </div>
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:scale-105"
                  onClick={() => navigate('/login')}
                >
                  <Sparkles className="mr-2 w-5 h-5" />
                  Hemen Başla
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;