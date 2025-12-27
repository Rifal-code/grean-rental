import { faqs } from '@/data/campingItems';
import FAQAccordion from '@/components/FAQAccordion';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { MessageCircle, HelpCircle } from 'lucide-react';

const FAQ = () => {
  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Header */}
      <div className="bg-muted/50 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'FAQ' }]} />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-2">
            Pertanyaan yang Sering Diajukan
          </h1>
          <p className="text-muted-foreground">
            Temukan jawaban untuk pertanyaan umum seputar layanan kami
          </p>
        </div>
      </div>

      {/* FAQ Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-12 md:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Masih Punya Pertanyaan?
            </h2>
            <p className="text-muted-foreground mb-6">
              Jika Anda tidak menemukan jawaban yang dicari, jangan ragu untuk menghubungi kami langsung. Tim kami siap membantu!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <a
                  href="https://wa.me/6281234567890?text=Halo%20admin,%20saya%20ingin%20bertanya%20tentang%20layanan%20CampRent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat via WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
