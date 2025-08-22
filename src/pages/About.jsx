import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Eye, User } from 'lucide-react';

const teamMembers = [
  { name: 'Dr. Arifin', role: 'Paleoantropolog Utama', image: '/images/user-placeholder.svg' },
  { name: 'Siti Nurhaliza, M.Hum.', role: 'Arkeolog & Kurator', image: '/images/user-placeholder.svg' },
  { name: 'Bambang P.', role: 'Spesialis Geologi', image: '/images/user-placeholder.svg' },
];

const About = () => {
  return (
    <div className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Story */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">Kisah Kami</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-text-secondary">
            Berawal dari kecintaan pada sejarah dan misteri evolusi manusia, "Tentang Manusia Purba" didirikan untuk menjadi jembatan antara penemuan ilmiah dan masyarakat luas. Kami percaya bahwa memahami masa lalu adalah kunci untuk membentuk masa depan yang lebih baik.
          </p>
        </motion.section>

        {/* Mission & Vision */}
        <section className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-2 lg:mt-28">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-amber-100 p-3 text-primary"><Eye size={28} /></div>
              <h2 className="text-3xl font-bold text-text-primary">Visi Kami</h2>
            </div>
            <p className="mt-4 text-text-secondary">Menjadi sumber utama informasi dan edukasi tentang prasejarah dan evolusi manusia di Asia Tenggara, yang menginspirasi generasi baru untuk mencintai sains dan sejarah.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}>
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-amber-100 p-3 text-primary"><Heart size={28} /></div>
              <h2 className="text-3xl font-bold text-text-primary">Misi Kami</h2>
            </div>
            <ul className="mt-4 list-inside list-disc space-y-2 text-text-secondary">
              <li>Menyajikan data penelitian yang akurat dengan cara yang menarik.</li>
              <li>Mengadakan pameran dan workshop edukatif yang interaktif.</li>
              <li>Berkolaborasi dengan institusi pendidikan dan penelitian.</li>
              <li>Melestarikan situs dan artefak prasejarah untuk generasi mendatang.</li>
            </ul>
          </motion.div>
        </section>

        {/* Team Section */}
        <section className="mt-20 text-center lg:mt-28">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">Tim Ahli Kami</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary">
            Dipimpin oleh para profesional berdedikasi dengan hasrat untuk mengungkap masa lalu.
          </p>
          <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-stone-200 text-secondary">
                  <User size={64} />
                </div>
                <h3 className="mt-6 text-xl font-bold text-text-primary">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;