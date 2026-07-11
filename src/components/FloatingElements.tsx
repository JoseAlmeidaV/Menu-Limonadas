import { motion, useScroll, useTransform } from 'framer-motion'

const floatingItems = [
  { emoji: '🍋', top: '8%', left: '4%', size: 'text-5xl', speed: 0.3, delay: 0 },
  { emoji: '🌿', top: '22%', right: '6%', size: 'text-4xl', speed: 0.5, delay: 1 },
  { emoji: '☀️', top: '4%', right: '18%', size: 'text-3xl', speed: 0.2, delay: 0.5 },
  { emoji: '🍋', top: '55%', left: '2%', size: 'text-4xl', speed: 0.6, delay: 2 },
  { emoji: '🌿', top: '70%', right: '4%', size: 'text-5xl', speed: 0.4, delay: 1.5 },
  { emoji: '🫐', top: '42%', right: '2%', size: 'text-3xl', speed: 0.7, delay: 3 },
  { emoji: '🌸', top: '82%', left: '8%', size: 'text-3xl', speed: 0.35, delay: 2.5 },
  { emoji: '🧃', top: '35%', left: '12%', size: 'text-2xl', speed: 0.45, delay: 4 },
  { emoji: '🍋', top: '90%', right: '15%', size: 'text-3xl', speed: 0.55, delay: 1 },
  { emoji: '✨', top: '15%', left: '20%', size: 'text-2xl', speed: 0.25, delay: 0.8 },
  { emoji: '🌿', top: '48%', left: '6%', size: 'text-2xl', speed: 0.65, delay: 3.5 },
  { emoji: '🍋', top: '65%', right: '12%', size: 'text-4xl', speed: 0.5, delay: 2 },
]

export default function FloatingElements() {
  const { scrollYProgress } = useScroll()

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {floatingItems.map((item, index) => (
        <FloatingItem
          key={index}
          item={item}
          index={index}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </div>
  )
}

function FloatingItem({
  item,
  index,
  scrollYProgress,
}: {
  item: (typeof floatingItems)[0]
  index: number
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -200 * item.speed],
  )

  return (
    <motion.span
      className={`absolute ${item.size} select-none opacity-[0.18]`}
      style={{
        top: item.top,
        left: item.left,
        right: item.right,
        y,
      }}
      animate={{
        rotate: [0, 15, -10, 8, 0],
        scale: [1, 1.1, 0.95, 1.05, 1],
      }}
      transition={{
        duration: 6 + index * 0.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: item.delay,
      }}
    >
      {item.emoji}
    </motion.span>
  )
}
