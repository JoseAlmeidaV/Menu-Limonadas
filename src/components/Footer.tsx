import { motion } from 'framer-motion'

const confetti = ['🍋', '✨', '🌿', '🫐', '🧃', '🌸']

export default function Footer() {
  // Sección de contacto — desactivada por el momento
  return null

  /* eslint-disable no-unreachable */
  return (
    <footer id="contacto" className="relative px-6 pb-10 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-6xl"
      >
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-tropical-green to-tropical-leaf p-10 text-center text-white sm:p-16">
          {/* Gradiente animado de fondo */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-lemon/10 via-transparent to-tropical-pink/10"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Confetti flotante */}
          {confetti.map((emoji, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl opacity-30"
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              {emoji}
            </motion.span>
          ))}

          <motion.img
            src="/logo.png"
            alt="Limonadas"
            className="relative z-10 mx-auto h-24 w-24 rounded-full object-cover shadow-xl ring-4 ring-lemon/50"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            whileHover={{ rotate: 10, scale: 1.1 }}
            animate={{ y: [0, -6, 0] }}
          />

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="relative z-10 mt-6 font-display text-3xl font-bold sm:text-4xl"
          >
            ¿Listo para probar?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative z-10 mx-auto mt-4 max-w-md font-body text-lg text-white/80"
          >
            Visítanos y disfruta de la mejor limonada artesanal. ¡Te esperamos
            con los brazos abiertos!
          </motion.p>

          <motion.div
            className="relative z-10 mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <motion.a
              href="https://wa.me/"
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                boxShadow: [
                  '0 8px 25px rgba(255,217,61,0.3)',
                  '0 12px 35px rgba(255,217,61,0.5)',
                  '0 8px 25px rgba(255,217,61,0.3)',
                ],
              }}
              transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
              className="relative overflow-hidden rounded-full bg-lemon px-8 py-4 font-display font-bold text-tropical-green shadow-xl"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5 }}
              />
              <span className="relative">📱 Pedir por WhatsApp</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="relative z-10 mt-12 border-t border-white/20 pt-8"
          >
            <motion.p
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="font-display text-lg font-bold text-lemon"
            >
              LIMONADAS
            </motion.p>
            <p className="mt-2 font-body text-sm text-white/60">
              HECHAS A MANO • NATURAL • SABOR REAL
            </p>
            <p className="mt-4 font-body text-xs text-white/40">
              © {new Date().getFullYear()} Limonadas. Todos los derechos
              reservados.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  )
  /* eslint-enable no-unreachable */
}
