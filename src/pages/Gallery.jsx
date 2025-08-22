import React from 'react';
import { motion } from 'framer-motion';

const galleryItems = [
  { src: '/images/fossil.svg', title: 'Fosil Amonit', description: 'Contoh fosil dari periode Jurassic.' },
  { src: '/images/stone-tool.svg', title: 'Alat Batu Acheulean', description: 'Kapak tangan khas Homo erectus.' },
  { src: '/images/cave-painting.svg', title: 'Lukisan Gua', description: 'Representasi seni prasejarah.' },
  { src: '/images/human-evolution.svg', title: 'Jejak Evolusi', description: 'Simbol perjalanan spesies manusia.' },
  { src: '/images/fire.svg', title: 'Penemuan Api', description: 'Titik balik dalam sejarah manusia.' },
  { src: '/images/mammoth.svg', title: 'Fauna Megalitikum', description: 'Mamut, salah satu hewan buruan utama.' },
];

const Gallery = () => {
  return (
    <div className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">Galeri Penemuan</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-text-secondary">
            Lihat lebih dekat artefak, fosil, dan rekonstruksi yang menceritakan kisah luar biasa nenek moyang kita.
          </p>
        </motion.section>

        <section className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-lg border border-stone-200 bg-surface shadow-sm"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-64 w-full object-contain p-8 transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="flex h-full flex-col items-center justify-center p-4 text-center text-white">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Gallery;