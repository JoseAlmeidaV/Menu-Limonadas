import { motion } from 'framer-motion'
import AnimatedText from './AnimatedText'

const orbitEmojis = ['🍋', '🌿', '☀️', '🫐', '🌸']

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      <div className="absolute inset-0 bg-paper-texture" />

      <motion.div
        className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-tropical-blue/10 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-tropical-pink/10 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lemon/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
          className="relative mx-auto mb-8 h-48 w-48 sm:h-64 sm:w-64"
        >
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute inset-0 rounded-full border-2 border-lemon/30"
              animate={{ scale: [1, 1.3 + ring * 0.15], opacity: [0.6, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: ring * 0.6,
                ease: 'easeOut',
              }}
            />
          ))}

          {orbitEmojis.map((emoji, i) => (
            <motion.span
              key={emoji}
              className="absolute left-1/2 top-1/2 text-2xl sm:text-3xl"
              animate={{
                x: [
                  Math.cos((i / orbitEmojis.length) * Math.PI * 2) * 110,
                  Math.cos((i / orbitEmojis.length) * Math.PI * 2 + Math.PI) * 110,
                  Math.cos((i / orbitEmojis.length) * Math.PI * 2) * 110,
                ],
                y: [
                  Math.sin((i / orbitEmojis.length) * Math.PI * 2) * 110,
                  Math.sin((i / orbitEmojis.length) * Math.PI * 2 + Math.PI) * 110,
                  Math.sin((i / orbitEmojis.length) * Math.PI * 2) * 110,
                ],
                rotate: [0, 360],
              }}
              transition={{
                duration: 12 + i * 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ marginLeft: '-0.75rem', marginTop: '-0.75rem' }}
            >
              {emoji}
            </motion.span>
          ))}

          <motion.img
            src="/logo.png"
            alt="Logo Limonadas"
            className="relative z-10 mx-auto h-full w-full rounded-full object-cover shadow-2xl ring-4 ring-lemon/50"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.05, rotate: 5 }}
          />
        </motion.div>

        <h1 className="font-display text-5xl font-bold sm:text-7xl">
          <AnimatedText
            text="LIMONADAS"
            className="text-tropical-blue text-shadow-lemon animate-shimmer"
            delay={0.15}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.35 }}
          className="mt-4 font-display text-lg font-medium tracking-widest text-tropical-green sm:text-xl"
        >
          HECHAS A MANO{' '}
          <span className="text-lemon">•</span> NATURAL{' '}
          <span className="text-lemon">•</span> SABOR REAL
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.35 }}
          className="mx-auto mt-6 max-w-lg font-body text-lg text-tropical-green/80"
        >
          Descubre nuestras limonadas artesanales, preparadas con ingredientes
          frescos y mucho amor tropical.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.35 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <motion.a
            href="#menu"
            className="group relative overflow-hidden rounded-full bg-lemon px-10 py-4 font-display text-lg font-bold text-tropical-green shadow-xl shadow-lemon/30"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            animate={{
              boxShadow: [
                '0 10px 30px rgba(255,217,61,0.3)',
                '0 15px 40px rgba(255,217,61,0.5)',
                '0 10px 30px rgba(255,217,61,0.3)',
              ],
            }}
            transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
            <span className="relative">🍋 Ver Nuestro Menú</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mx-auto flex h-12 w-7 items-start justify-center rounded-full border-2 border-tropical-green/40 p-2"
          >
            <motion.div
              animate={{ y: [0, 16, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="h-3 w-1.5 rounded-full bg-tropical-green/60"
            />
          </motion.div>
          <motion.p
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-2 text-sm text-tropical-green/50"
          >
            Desliza para explorar ↓
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
