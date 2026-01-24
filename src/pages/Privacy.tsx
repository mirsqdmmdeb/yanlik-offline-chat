import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Shield, Lock, Eye, Database, UserCheck, Mail } from 'lucide-react';

const Privacy = () => {
  const navigate = useNavigate();

  const sections = [
    {
      icon: Database,
      title: '1. Veri Toplama ve Kullanım',
      gradient: 'from-blue-500 to-cyan-500',
      content: (
        <>
          <p className="leading-relaxed mb-2">
            Yanlik, şu anda tamamen tarayıcı tabanlı bir demo uygulamasıdır. <strong className="text-primary">Hiçbir kişisel veri sunucuya gönderilmemektedir.</strong>
          </p>
          <p className="leading-relaxed">
            Tüm sohbet geçmişiniz sadece tarayıcınızın yerel depolama alanında (localStorage) saklanır ve yalnızca sizin cihazınızda kalır.
          </p>
        </>
      ),
    },
    {
      icon: Lock,
      title: '2. KVKK Uyumluluğu',
      gradient: 'from-green-500 to-emerald-500',
      content: (
        <>
          <p className="leading-relaxed mb-3">
            Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, Yanlik:
          </p>
          <ul className="space-y-2">
            {[
              'Kişisel verilerinizi toplamaz',
              'Verilerinizi üçüncü taraflarla paylaşmaz',
              'Verilerinizi sunucularda saklamaz',
              'Çerez kullanmaz (zorunlu teknik çerezler hariç)',
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      icon: Eye,
      title: '3. Yerel Depolama (localStorage)',
      gradient: 'from-purple-500 to-pink-500',
      content: (
        <>
          <p className="leading-relaxed mb-3">
            Sohbet geçmişiniz ve tercihleriniz tarayıcınızın localStorage özelliği ile saklanır:
          </p>
          <ul className="space-y-2">
            {[
              'Bu veriler sadece sizin cihazınızda bulunur',
              'İstediğiniz zaman tarayıcı ayarlarından silebilirsiniz',
              'Farklı cihazlar arasında senkronize edilmez',
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      icon: Shield,
      title: '4. Güvenlik',
      gradient: 'from-yellow-500 to-orange-500',
      content: (
        <p className="leading-relaxed">
          Yanlik, SSL/TLS şifrelemesi ile sunulur. Ancak bu demo bir prototip olduğundan, 
          <strong className="text-primary"> hassas kişisel bilgilerinizi (TC kimlik, kredi kartı, şifre vb.) paylaşmayınız.</strong>
        </p>
      ),
    },
    {
      icon: UserCheck,
      title: '5. Haklarınız',
      gradient: 'from-cyan-500 to-blue-500',
      content: (
        <>
          <p className="leading-relaxed mb-3">
            KVKK kapsamında sahip olduğunuz haklar:
          </p>
          <ul className="space-y-2">
            {[
              'Verilerinizin işlenip işlenmediğini öğrenme',
              'Verilerinize erişim talep etme',
              'Verilerinizin düzeltilmesini isteme',
              'Verilerinizin silinmesini talep etme',
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="leading-relaxed mt-3 text-sm">
            Şu an için tüm verileriniz cihazınızda olduğundan, tarayıcı ayarlarınızdan silebilirsiniz.
          </p>
        </>
      ),
    },
    {
      icon: Mail,
      title: '6. İletişim',
      gradient: 'from-pink-500 to-rose-500',
      content: (
        <>
          <p className="leading-relaxed mb-3">
            Gizlilik politikası hakkında sorularınız için:
          </p>
          <div className="space-y-2">
            <a href="https://instagram.com/mirsqdmmdevs" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary hover:underline">
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-xs text-white">IG</span>
              @mirsqdmmdevs
            </a>
            <a href="https://github.com/mirsqdmmdeb" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary hover:underline">
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xs text-white">GH</span>
              mirsqdmmdeb
            </a>
          </div>
        </>
      ),
    },
  ];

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

          {/* Header Card */}
          <Card className="bg-gradient-to-br from-green-500/20 via-card/80 to-emerald-500/20 backdrop-blur-xl border-green-500/30 shadow-2xl mb-6 animate-scale-in">
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30 animate-pulse-glow">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold">Gizlilik Politikası & KVKK</CardTitle>
              <p className="text-sm text-muted-foreground">Son güncelleme: {new Date().toLocaleDateString('tr-TR')}</p>
            </CardHeader>
          </Card>

          {/* Content Sections */}
          <div className="space-y-4">
            {sections.map((section, idx) => (
              <Card 
                key={idx}
                className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${section.gradient} flex items-center justify-center shadow-lg`}>
                      <section.icon className="w-5 h-5 text-white" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  {section.content}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Important Note */}
          <Card className="mt-6 bg-gradient-to-r from-primary/10 to-green-500/10 border-primary/20 backdrop-blur-xl shadow-xl animate-fade-in">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-green-500 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium mb-1">Önemli Not</p>
                  <p className="text-sm text-muted-foreground">
                    Bu gizlilik politikası, Yanlik'in mevcut demo sürümü için geçerlidir. 
                    Gelecek sürümlerde değişiklik gösterebilir ve kullanıcılara duyurulacaktır.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Privacy;