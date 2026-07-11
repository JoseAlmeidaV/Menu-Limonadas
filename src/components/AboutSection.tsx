import { motion } from 'framer-motion'

export default function AboutSection() {
  const features = [
    {
      icon: '🤲',
      title: 'Hechas a Mano',
      description: 'Cada limonada se prepara al momento, con dedicación y cariño.',
    },
    {
      icon: '🌱',
      title: '100% Natural',
      description: 'Sin conservadores ni colorantes. Solo ingredientes frescos.',
    },
    {
      icon: '✨',
      title: 'Sabor Real',
      description:
        'El auténtico sabor tropical que solo los ingredientes naturales dan.',
    },
  ]

  return (
    <section id="nosotros" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="glass-card relative overflow-hidden p-10 sm:p-16"
        >
          <motion.div
            className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-lemon/10 blur-3xl"
            animate={{ scale: [1, 1.3, 1], x: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-tropical-blue/10 blur-3xl"
            animate={{ scale: [1, 1.2, 1], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="font-display text-4xl font-bold text-tropical-blue text-shadow-lemon">
                Nuestra Historia
              </h2>
              <p className="mt-6 font-body text-lg leading-relaxed text-tropical-green/80">
                Nacimos con una misión simple: compartir el sabor auténtico de
                las limonadas artesanales. Como nuestro mono tropical, creemos
                que la vida es mejor con una limonada fresca en la mano.
              </p>
              <p className="mt-4 font-body text-lg leading-relaxed text-tropical-green/80">
                Cada vaso que servimos lleva la frescura del limón, la pasión
                por lo natural y el amor por lo hecho a mano.
              </p>
            </motion.div>

            <div className="grid gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  whileHover={{
                    x: 8,
                    scale: 1.02,
                    boxShadow: '0 10px 30px rgba(82,183,136,0.2)',
                  }}
                  className="flex items-start gap-4 rounded-2xl border border-tropical-leaf/20 bg-white/50 p-6 transition-colors hover:border-tropical-leaf/40"
                >
                  <motion.span
                    className="text-4xl"
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                    whileHover={{ scale: 1.2, rotate: 15 }}
                  >
                    {feature.icon}
                  </motion.span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-tropical-green">
                      {feature.title}
                    </h3>
                    <p className="mt-1 font-body text-tropical-green/70">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
