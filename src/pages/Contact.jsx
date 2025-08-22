import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/Button';

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    // Here you would typically send the data to a server
    alert("Pesan Anda telah terkirim! (Lihat console untuk data)");
  };

  return (
    <div className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">Hubungi Kami</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-text-secondary">
            Punya pertanyaan, ide kolaborasi, atau ingin merencanakan kunjungan? Kami siap mendengar dari Anda.
          </p>
        </motion.section>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:mt-24">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-primary">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  {...register("name", { required: "Nama lengkap wajib diisi" })}
                  className={`mt-1 block w-full rounded-md border-stone-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm ${errors.name ? 'border-red-500' : ''}`}
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-primary">Email</label>
                <input
                  type="email"
                  id="email"
                  {...register("email", { required: "Email wajib diisi", pattern: { value: /^\S+@\S+$/i, message: "Format email tidak valid" } })}
                  className={`mt-1 block w-full rounded-md border-stone-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm ${errors.email ? 'border-red-500' : ''}`}
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-primary">Pesan</label>
                <textarea
                  id="message"
                  rows="4"
                  {...register("message", { required: "Pesan tidak boleh kosong" })}
                  className={`mt-1 block w-full rounded-md border-stone-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm ${errors.message ? 'border-red-500' : ''}`}
                ></textarea>
                {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
              </div>
              <div>
                <Button type="submit" variant="primary" className="w-full">
                  Kirim Pesan <Send size={18} />
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-start gap-4">
              <div className="mt-1 rounded-full bg-amber-100 p-3 text-primary"><MapPin size={24} /></div>
              <div>
                <h3 className="text-xl font-semibold text-text-primary">Alamat Kantor</h3>
                <p className="text-text-secondary">Museum Nasional Indonesia<br />Jl. Medan Merdeka Barat No. 12, Jakarta Pusat</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 rounded-full bg-amber-100 p-3 text-primary"><Phone size={24} /></div>
              <div>
                <h3 className="text-xl font-semibold text-text-primary">Telepon</h3>
                <p className="text-text-secondary">Hubungi tim kami untuk informasi cepat.</p>
                <a href="tel:+62211234567" className="text-primary hover:underline">+62 21 1234 567</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 rounded-full bg-amber-100 p-3 text-primary"><Mail size={24} /></div>
              <div>
                <h3 className="text-xl font-semibold text-text-primary">Email</h3>
                <p className="text-text-secondary">Untuk pertanyaan umum dan kolaborasi.</p>
                <a href="mailto:info@manusiapurba.id" className="text-primary hover:underline">info@manusiapurba.id</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;