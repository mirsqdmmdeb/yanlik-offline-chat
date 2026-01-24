import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, HelpCircle, MessageCircle, Shield, Zap, Database, Mic, Sparkles } from 'lucide-react';

const FAQ_ITEMS = [
  {
    category: 'Genel',
    icon: HelpCircle,
    gradient: 'from-blue-500 to-cyan-500',
    questions: [
      {
        q: 'Yanlik nedir?',
        a: 'Yanlik, tamamen tarayıcınızda çalışan, internet gerektirmeyen bir yapay zeka asistanı demosudur. mirsqdmmdevs tarafından geliştirilmiştir ve 400+ bilgi kategorisinde yardımcı olabilir.',
      },
      {
        q: 'Yanlik ücretsiz mi?',
        a: 'Evet, Yanlik tamamen ücretsizdir. Hiçbir ücret veya abonelik gerektirmez.',
      },
      {
        q: 'Hangi dilleri destekliyor?',
        a: 'Yanlik öncelikli olarak Türkçe için optimize edilmiştir. Ancak İngilizce ve diğer dillerde de temel düzeyde yanıt verebilir.',
      },
      {
        q: 'Mobil cihazlarda çalışır mı?',
        a: 'Evet, Yanlik tüm modern tarayıcılarda ve mobil cihazlarda çalışır. Responsive tasarımı sayesinde her ekran boyutuna uyum sağlar.',
      },
    ],
  },
  {
    category: 'Gizlilik & Güvenlik',
    icon: Shield,
    gradient: 'from-green-500 to-emerald-500',
    questions: [
      {
        q: 'Verilerim nerede saklanıyor?',
        a: 'Tüm verileriniz yalnızca cihazınızda (IndexedDB ve LocalStorage) saklanır. Hiçbir veri sunuculara gönderilmez veya bulutta depolanmaz.',
      },
      {
        q: 'Konuşmalarım gizli mi?',
        a: 'Evet, konuşmalarınız tamamen gizlidir. Veriler cihazınızdan çıkmaz ve şifrelenmemiş olsa da sadece sizin erişiminize açıktır.',
      },
      {
        q: 'Verilerimi nasıl silebilirim?',
        a: 'Ayarlar sayfasından "Tüm Verileri Sil" seçeneğini kullanarak tüm verilerinizi kalıcı olarak silebilirsiniz. Bu işlem geri alınamaz.',
      },
      {
        q: 'Çerezler ne için kullanılıyor?',
        a: 'Çerezler yalnızca tema tercihleri ve isteğe bağlı Google Analytics için kullanılır. Analytics\'i ayarlardan kapatabilirsiniz.',
      },
    ],
  },
  {
    category: 'Özellikler',
    icon: Zap,
    gradient: 'from-yellow-500 to-orange-500',
    questions: [
      {
        q: 'Hangi konularda yardımcı olabilir?',
        a: 'Türkiye\'nin 81 ili, programlama (JavaScript, Python, vb.), matematik hesaplamaları, tarih/coğrafya, bilim, motivasyon sözleri ve 400+ farklı kategoride bilgi sağlayabilir.',
      },
      {
        q: 'Komutlar nasıl kullanılır?',
        a: '/kronometre başlat, /stil formal, /memory add gibi komutlarla özel işlevleri tetikleyebilirsiniz. Komut listesi için "Ne yapabilirsin?" diye sorabilirsiniz.',
      },
      {
        q: 'Favoriler nasıl çalışır?',
        a: 'Herhangi bir mesajın yanındaki yıldız ikonuna tıklayarak favorilere ekleyebilirsiniz. Favorilerinize Ctrl+F ile veya menüden erişebilirsiniz.',
      },
      {
        q: 'Arama özelliği var mı?',
        a: 'Evet, Ctrl+K kısayolu ile tüm sohbet geçmişinizde arama yapabilirsiniz.',
      },
    ],
  },
  {
    category: 'Sesli Asistan',
    icon: Mic,
    gradient: 'from-purple-500 to-pink-500',
    questions: [
      {
        q: 'Sesli komut nasıl kullanılır?',
        a: 'Mikrofon butonuna tıklayarak sesli soru sorabilirsiniz. Tarayıcınızın mikrofon iznine sahip olması gerekir.',
      },
      {
        q: 'Yanıtları sesli dinleyebilir miyim?',
        a: 'Evet, her AI mesajının yanındaki hoparlör ikonuna tıklayarak yanıtı sesli dinleyebilirsiniz. Otomatik okuma seçeneği de mevcuttur.',
      },
      {
        q: 'Hangi tarayıcılar destekleniyor?',
        a: 'Web Speech API destekleyen tüm modern tarayıcılar (Chrome, Edge, Safari) sesli özellikleri kullanabilir.',
      },
    ],
  },
  {
    category: 'Teknik',
    icon: Database,
    gradient: 'from-cyan-500 to-blue-500',
    questions: [
      {
        q: 'İnternet olmadan çalışır mı?',
        a: 'Evet, Yanlik tamamen offline çalışabilir. Sadece ilk yüklemede internet gerekir, sonrasında tüm özellikler internetsiz çalışır.',
      },
      {
        q: 'Hangi AI modeli kullanılıyor?',
        a: 'Yanlik, özel olarak geliştirilmiş GPT-6 Offline Engine simülasyonunu kullanır. Bu, gerçek bir LLM değil, kural tabanlı gelişmiş bir cevap motorudur.',
      },
      {
        q: 'Neden bazen yanlış cevaplar veriyor?',
        a: 'Yanlik bir demo projesidir ve sınırlı bilgi tabanına sahiptir. Gerçek bir AI modeli olmadığı için bazı konularda hata yapabilir. Önemli kararlar için profesyonel kaynaklara başvurun.',
      },
      {
        q: 'Veriler ne kadar yer kaplıyor?',
        a: 'Tipik kullanımda birkaç MB civarında yer kaplar. Admin panelinden depolama kullanımını görebilirsiniz.',
      },
    ],
  },
];

const FAQ = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-3/4 left-1/3 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse-glow" />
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
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Sıkça Sorulan Sorular</h1>
              <p className="text-muted-foreground">Yanlik hakkında merak edilenler</p>
            </div>
          </div>

          <div className="space-y-6">
            {FAQ_ITEMS.map((category, categoryIdx) => {
              const Icon = category.icon;
              return (
                <Card 
                  key={category.category} 
                  className="bg-card/60 backdrop-blur-xl border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${categoryIdx * 0.1}s` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((item, idx) => (
                        <AccordionItem 
                          key={idx} 
                          value={`${category.category}-${idx}`}
                          className="border-border/30"
                        >
                          <AccordionTrigger className="text-left hover:text-primary transition-colors py-4">
                            <span className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.gradient}`} />
                              {item.q}
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground pl-4 pb-4">
                            {item.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* CTA Card */}
          <Card className="mt-8 bg-gradient-to-r from-primary/10 via-purple-500/10 to-cyan-500/10 border-primary/20 backdrop-blur-xl shadow-xl animate-fade-in">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center animate-pulse-glow">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">Sorunuz burada yok mu?</p>
                    <p className="text-sm text-muted-foreground">Yanlik'e doğrudan sorabilirsiniz</p>
                  </div>
                </div>
                <Button 
                  onClick={() => navigate('/chat')}
                  className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-lg shadow-primary/25 hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Yanlik'e Sor
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FAQ;