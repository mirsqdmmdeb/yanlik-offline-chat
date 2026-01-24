import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, FileText, CheckCircle, AlertTriangle, Scale, Shield, Clock, User, Mail } from 'lucide-react';

const Terms = () => {
  const navigate = useNavigate();

  const sections = [
    {
      icon: CheckCircle,
      title: '1. Kabul ve Onay',
      gradient: 'from-green-500 to-emerald-500',
      content: (
        <p className="leading-relaxed">
          Yanlik'i kullanarak bu kullanım şartlarını kabul etmiş sayılırsınız. 
          Eğer bu şartları kabul etmiyorsanız, lütfen siteyi kullanmayınız.
        </p>
      ),
    },
    {
      icon: FileText,
      title: '2. Hizmet Tanımı',
      gradient: 'from-blue-500 to-cyan-500',
      content: (
        <>
          <p className="leading-relaxed mb-3">
            Yanlik, <strong className="text-primary">demo/prototip amaçlı</strong> bir yapay zeka chat uygulamasıdır:
          </p>
          <ul className="space-y-2">
            {[
              'Şu an gerçek bir AI modeli içermemektedir',
              'Verilen cevaplar önceden tanımlanmış şablonlardır',
              'Backend/API entegrasyonu yoktur',
              'Öğrenme amaçlı bir projedir',
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      icon: User,
      title: '3. Kullanıcı Sorumlulukları',
      gradient: 'from-purple-500 to-pink-500',
      content: (
        <>
          <p className="leading-relaxed mb-3">Kullanıcı olarak:</p>
          <ul className="space-y-2">
            {[
              'Yasal olmayan içerik paylaşmayacaksınız',
              'Sistemi kötüye kullanmayacaksınız',
              'Başkalarının haklarını ihlal etmeyeceksiniz',
              'Hassas kişisel bilgilerinizi paylaşmayacaksınız',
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
      icon: AlertTriangle,
      title: '4. Sorumluluk Reddi',
      gradient: 'from-yellow-500 to-orange-500',
      isWarning: true,
      content: (
        <div className="space-y-3">
          <p className="font-semibold text-yellow-500 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            ÖNEMLİ UYARILAR
          </p>
          <ul className="space-y-3">
            {[
              { label: 'Tıbbi Tavsiye Değil', desc: 'Sağlık sorunlarınız için mutlaka bir doktora başvurun.' },
              { label: 'Finansal Tavsiye Değil', desc: 'Yatırım kararları için profesyonellere danışın.' },
              { label: 'Hukuki Tavsiye Değil', desc: 'Hukuki konularda avukata danışınız.' },
              { label: 'Garanti Yok', desc: 'Verilen yanıtların doğruluğu garanti edilmez.' },
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2" />
                <div>
                  <span className="font-medium text-foreground">{item.label}:</span>
                  <span className="text-muted-foreground"> {item.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      icon: Clock,
      title: '5. Hizmet Kesintileri',
      gradient: 'from-cyan-500 to-blue-500',
      content: (
        <p className="leading-relaxed">
          Yanlik "olduğu gibi" sunulmaktadır. Hizmetin kesintisiz çalışacağına dair bir garanti yoktur. 
          Bakım, güncelleme veya teknik sorunlar nedeniyle hizmet geçici olarak durabilir.
        </p>
      ),
    },
    {
      icon: Scale,
      title: '6. Fikri Mülkiyet',
      gradient: 'from-pink-500 to-rose-500',
      content: (
        <p className="leading-relaxed">
          Yanlik'in tasarımı, kodu ve içeriği <span className="text-primary font-semibold">mirsqdmmdevs</span> tarafından 
          oluşturulmuştur ve telif hakları ile korunmaktadır. İzinsiz kopyalanması yasaktır.
        </p>
      ),
    },
    {
      icon: Shield,
      title: '7. Yaş Sınırı',
      gradient: 'from-green-500 to-teal-500',
      content: (
        <p className="leading-relaxed">
          Yanlik'i kullanmak için en az 13 yaşında olmanız gerekmektedir. 
          13 yaşından küçükseniz, ebeveyn veya vasi izni ile kullanabilirsiniz.
        </p>
      ),
    },
    {
      icon: Mail,
      title: '8. İletişim',
      gradient: 'from-indigo-500 to-purple-500',
      content: (
        <>
          <p className="leading-relaxed mb-3">
            Kullanım şartları hakkında sorularınız için:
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
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-float" />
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
          <Card className="bg-gradient-to-br from-blue-500/20 via-card/80 to-cyan-500/20 backdrop-blur-xl border-blue-500/30 shadow-2xl mb-6 animate-scale-in">
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/30 animate-pulse-glow">
                <FileText className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold">Kullanım Şartları</CardTitle>
              <p className="text-sm text-muted-foreground">Son güncelleme: {new Date().toLocaleDateString('tr-TR')}</p>
            </CardHeader>
          </Card>

          {/* Content Sections */}
          <div className="space-y-4">
            {sections.map((section, idx) => (
              <Card 
                key={idx}
                className={`bg-card/60 backdrop-blur-xl border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 animate-fade-in ${
                  section.isWarning ? 'border-yellow-500/30' : ''
                }`}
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

          {/* Warning Note */}
          <Card className="mt-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/20 backdrop-blur-xl shadow-xl animate-fade-in">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium mb-1">Sorumluluk Uyarısı</p>
                  <p className="text-sm text-muted-foreground">
                    Yanlik kullanımı tamamen kendi sorumluluğunuzdadır. Bu site öğrenme ve demo amaçlıdır. 
                    Kritik kararlar için profesyonel kaynaklara danışınız.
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

export default Terms;