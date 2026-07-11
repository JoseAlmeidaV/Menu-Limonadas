import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useRef } from 'react'
import type { MenuItem } from '../data/menuItems'

interface MenuCardProps {
  item: MenuItem
  index: number
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
      staggerChildren: 0.04,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
}

export default function MenuCard({ item, index }: MenuCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [30, -20])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.97])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 400,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 400,
    damping: 30,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, rotateX, rotateY, transformPerspective: 1000 }}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative"
    >
      <div className="glass-card relative overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-lemon/30">
        <div className="relative h-3 overflow-hidden">
          <motion.div
            className={`h-full w-[200%] bg-gradient-to-r ${item.gradient}`}
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <motion.div variants={itemVariants} className="relative p-8">
          <div className="flex items-start justify-between">
            <motion.span
              className="text-6xl"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.3, rotate: 15 }}
            >
              {item.emoji}
            </motion.span>
            <span
              className={`rounded-full ${item.accentColor} px-4 py-1 font-display text-xs font-bold text-white shadow-md`}
            >
              {item.tag}
            </span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-bold text-tropical-green">
            {item.name}
          </h3>
          <p className="font-display text-sm font-medium text-tropical-blue">
            {item.subtitle}
          </p>

          <p className="mt-4 font-body leading-relaxed text-tropical-green/70">
            {item.description}
          </p>

          <div className="mt-6">
            <p className="mb-2 font-display text-xs font-bold uppercase tracking-wider text-tropical-green/50">
              Ingredientes
            </p>
            <motion.div
              className="flex flex-wrap gap-2"
              variants={{
                visible: { transition: { staggerChildren: 0.03 } },
              }}
            >
              {item.ingredients.map((ingredient) => (
                <motion.span
                  key={ingredient}
                  variants={itemVariants}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="rounded-full border border-tropical-leaf/30 bg-tropical-leaf/10 px-3 py-1 font-body text-xs font-semibold text-tropical-green"
                >
                  {ingredient}
                </motion.span>
              ))}
            </motion.div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-tropical-green/10 pt-6">
            <span className="font-display text-4xl font-bold text-tropical-blue">
              {item.price}
            </span>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              className={`relative overflow-hidden rounded-full bg-gradient-to-r ${item.gradient} px-6 py-3 font-display text-sm font-bold text-white shadow-lg`}
            >
              <motion.span
                className="absolute inset-0 bg-white/20"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
              />
              <span className="relative">¡Quiero una! 🧃</span>
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          className={`absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${item.gradient} opacity-10 blur-2xl`}
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
    </motion.div>
  )
}
