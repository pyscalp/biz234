import React from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, Users, Check } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const services = [
  {
    icon: <Package size={32} />,
    title: "Pameran Interaktif & Imersif",
    description: "Kami merancang dan menyelenggarakan pameran yang membawa pengunjung kembali ke zaman prasejarah dengan diorama, replika, dan teknologi AR."
  },
  {
    icon: <Truck size={32} />,
    title: "Tur & Ekspedisi Arkeologi",
    description: "Bergabunglah dengan ekspedisi kami ke situs-situs penemuan penting, dipandu oleh arkeolog berpengalaman untuk pengalaman belajar di lapangan."
  },
  {
    icon: <Users size={32} />,
    title: "Workshop & Seminar Edukatif",
    description: "Kami menawarkan workshop praktis seperti pembuatan alat batu, dan seminar mendalam tentang topik-topik spesifik dalam evolusi manusia."
  },
];

const pricingTiers = [
  {
    name: 'Pelajar',
    price: 'Mulai dari Rp 50k',
    features: ['Akses Pameran Dasar', 'Diskon Workshop', 'Materi Edukasi Digital'],
    buttonText: 'Lihat Detail'
  },
  {
    name: 'Peneliti',
    price: 'Hubungi Kami',
    features: ['Akses Penuh ke Koleksi', 'Dukungan Penelitian', 'Kolaborasi Publikasi', 'Jaringan Profesional'],
    buttonText: 'Ajukan Kolaborasi',
    featured: true
  },
  {
    name: 'Grup Sekolah',
    price: 'Paket Khusus',
    features: ['Tur Terpandu', 'Workshop Interaktif', 'Modul Belajar Guru'],
    buttonText: 'Rencanakan Kunjungan'
  }
];

const Services = () => {
  return (
    <div className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">Layanan Kami</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-text-secondary">
            Dari pameran yang memukau hingga penelitian mendalam, kami menawarkan berbagai cara untuk terhubung dengan sejarah manusia.
          </p>
        </motion.section>

        {/* Service Cards */}
        <section className="mt-20 lg:mt-28">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mt-20 lg:mt-28">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">Investasi dalam Pengetahuan</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary">
              Pilih paket yang paling sesuai dengan kebutuhan eksplorasi Anda.
            </p>
          </div>
          <div className="mt-16 grid max-w-5xl grid-cols-1 gap-8 mx-auto lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <motion.div
                key={tier.name}
                className={`rounded-lg border p-8 flex flex-col ${tier.featured ? 'border-primary bg-amber-50 shadow-2xl' : 'border-stone-200 bg-surface shadow-sm'}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-2xl font-bold text-text-primary">{tier.name}</h3>
                <p className="mt-2 text-4xl font-extrabold text-primary">{tier.price}</p>
                <ul className="mt-8 space-y-4 text-text-secondary flex-grow">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={20} className="text-green-500 mt-1 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <Button as="Link" to="/contact" variant={tier.featured ? 'primary' : 'secondary'} className="w-full">
                    {tier.buttonText}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;