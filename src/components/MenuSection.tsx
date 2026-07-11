import { motion } from 'framer-motion'
import { menuItems } from '../data/menuItems'
import MenuCard from './MenuCard'

export default function MenuSection() {
  return (
    <section id="menu" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-16 text-center"
        >
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            className="inline-block rounded-full bg-tropical-leaf/20 px-6 py-2 font-display text-sm font-bold text-tropical-green"
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mr-2 inline-block"
            >
              🌴
            </motion.span>
            Nuestro Menú
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold text-tropical-blue text-shadow-lemon sm:text-5xl"
          >
            Elige tu Sabor
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="mx-auto mt-4 max-w-xl font-body text-lg text-tropical-green/70"
          >
            Tres limonadas únicas, cada una con su propia personalidad. Todas
            hechas al momento con ingredientes 100% naturales.
          </motion.p>

          <div className="mt-8 flex items-center justify-center gap-4">
            {['🍋', '🫐', '🐉'].map((emoji, i) => (
              <motion.span
                key={emoji}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.05, duration: 0.25 }}
                animate={{ y: [0, -8, 0] }}
                whileHover={{ scale: 1.3, rotate: 10 }}
                className="text-3xl"
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-1 lg:gap-12">
          {menuItems.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
