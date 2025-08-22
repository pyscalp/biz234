import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Check, Users, Package, Truck } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const Home = () => {
  const headline = "Jelajahi Kisah Manusia Purba";
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.08,
      },
    },
  };
  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-stone-200 via-stone-100 to-amber-100 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:text-7xl"
            variants={sentence}
            initial="hidden"
            animate="visible"
          >
            {headline.split("").map((char, index) => (
              <motion.span key={char + "-" + index} variants={letter}>
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          >
            Temukan asal-usul kita, evolusi, dan peninggalan kuno yang membentuk dunia modern. Sebuah perjalanan menakjubkan melintasi waktu.
          </motion.p>
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.8 }}
          >
            <Button as="Link" to="/gallery" variant="primary" className="text-lg">
              Mulai Penjelajahan <ArrowRight size={20} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">Layanan Edukasi Kami</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary">
              Kami menyediakan berbagai layanan untuk membawa sejarah ke kehidupan Anda.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card
              icon={<Package size={32} />}
              title="Pameran Interaktif"
              description="Rasakan pengalaman langsung dengan replika artefak dan diorama kehidupan purba yang imersif."
            />
            <Card
              icon={<Truck size={32} />}
              title="Tur Arkeologi"
              description="Ikuti tur ke situs-situs bersejarah penting dipandu oleh para ahli arkeologi kami."
            />
            <Card
              icon={<Users size={32} />}
              title="Workshop & Seminar"
              description="Perdalam pengetahuan Anda melalui workshop pembuatan alat batu dan seminar dari para peneliti."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-stone-200 py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">Apa Kata Mereka</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary">
              Pengalaman yang tak terlupakan bagi para pengunjung dan mitra kami.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-lg bg-surface p-8 shadow-sm">
              <div className="flex items-center gap-1 text-amber-500">
                <Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" />
              </div>
              <p className="mt-4 text-text-secondary">"Pamerannya sangat mendidik dan interaktif. Anak-anak saya sangat senang belajar tentang Homo erectus!"</p>
              <p className="mt-6 font-bold text-text-primary">- Budi Santoso, Pengunjung</p>
            </div>
            <div className="rounded-lg bg-surface p-8 shadow-sm">
              <div className="flex items-center gap-1 text-amber-500">
                <Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" />
              </div>
              <p className="mt-4 text-text-secondary">"Sebagai guru sejarah, sumber daya dari website ini sangat membantu saya dalam mengajar di kelas."</p>
              <p className="mt-6 font-bold text-text-primary">- Rina Wulandari, Guru SMA</p>
            </div>
            <div className="rounded-lg bg-surface p-8 shadow-sm">
              <div className="flex items-center gap-1 text-amber-500">
                <Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" />
              </div>
              <p className="mt-4 text-text-secondary">"Tur arkeologinya membuka mata saya tentang kekayaan sejarah Indonesia. Sangat direkomendasikan!"</p>
              <p className="mt-6 font-bold text-text-primary">- Alex Wijaya, Mahasiswa Arkeologi</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-secondary p-12 text-center text-white shadow-xl">
            <h2 className="text-3xl font-bold sm:text-4xl">Siap Menggali Lebih Dalam?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-300">
              Hubungi kami untuk kolaborasi, pertanyaan, atau untuk merencanakan kunjungan Anda berikutnya.
            </p>
            <div className="mt-8">
              <Button as="Link" to="/contact" variant="primary" className="text-lg">
                Hubungi Kami Sekarang <ArrowRight size={20} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;