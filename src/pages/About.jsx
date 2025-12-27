import Breadcrumb from '@/components/Breadcrumb';
import { CheckCircle, Heart, Target, Users, Award, Leaf } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Pelayanan Sepenuh Hati',
    desc: 'Kami melayani setiap pelanggan dengan dedikasi penuh dan keramahan.',
  },
  {
    icon: Award,
    title: 'Kualitas Terjamin',
    desc: 'Semua alat selalu dalam kondisi prima dan terawat dengan baik.',
  },
  {
    icon: Leaf,
    title: 'Cinta Alam',
    desc: 'Kami mendukung camping yang bertanggung jawab terhadap lingkungan.',
  },
];

const team = [
  {
    name: 'Ahmad Pratama',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
  },
  {
    name: 'Sari Dewi',
    role: 'Operations Manager',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
  },
  {
    name: 'Budi Santoso',
    role: 'Customer Relations',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300',
  },
];

const About = () => {
  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Header */}
      <div className="bg-muted/50 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Tentang Kami' }]} />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Tentang CampRent
          </h1>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-medium">Cerita Kami</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Dari Hobi Menjadi Misi
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  CampRent bermula dari kecintaan kami terhadap alam dan aktivitas outdoor. Sejak 2019, kami telah membantu ribuan pecinta alam mewujudkan petualangan camping mereka dengan menyediakan peralatan berkualitas tinggi.
                </p>
                <p>
                  Kami memahami bahwa tidak semua orang memiliki perlengkapan camping lengkap, terutama bagi pemula. Oleh karena itu, kami hadir untuk menjembatani kebutuhan tersebut dengan layanan sewa yang mudah, terjangkau, dan terpercaya.
                </p>
                <p>
                  Dengan pengalaman lebih dari 5 tahun, kami berkomitmen untuk terus memberikan pelayanan terbaik dan mendukung komunitas outdoor di Indonesia.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600"
                alt="Camping adventure"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
                <p className="text-3xl font-bold">5+</p>
                <p className="text-sm">Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 md:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-8 rounded-2xl border border-border/50">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Visi</h3>
              <p className="text-muted-foreground leading-relaxed">
                Menjadi penyedia layanan sewa alat camping terdepan di Indonesia yang membantu setiap orang menikmati keindahan alam dengan mudah dan bertanggung jawab.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl border border-border/50">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Misi</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  Menyediakan alat camping berkualitas dengan harga terjangkau
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  Memberikan pelayanan ramah dan profesional
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  Mendukung komunitas outdoor yang bertanggung jawab
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nilai Kami
            </h2>
            <p className="text-muted-foreground">
              Prinsip yang kami pegang dalam setiap layanan
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 bg-card rounded-2xl border border-border/50 text-center hover-lift"
              >
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 md:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tim Kami
            </h2>
            <p className="text-muted-foreground">
              Orang-orang di balik layanan CampRent
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl overflow-hidden border border-border/50 hover-lift text-center"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mengapa Memilih Kami?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Alat Lengkap', desc: '50+ jenis alat camping' },
              { title: 'Harga Transparan', desc: 'Tanpa biaya tersembunyi' },
              { title: 'Fleksibel', desc: 'Sewa harian atau mingguan' },
              { title: 'Support 24/7', desc: 'Siap membantu kapan saja' },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 bg-accent/50 rounded-xl text-center"
              >
                <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
