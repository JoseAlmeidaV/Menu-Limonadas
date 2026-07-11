import { motion } from 'framer-motion'

interface SectionDividerProps {
  flip?: boolean
  color?: string
}

export default function SectionDivider({
  flip = false,
  color = '#FFD93D',
}: SectionDividerProps) {
  return (
    <div className={`relative h-16 overflow-hidden ${flip ? 'rotate-180' : ''}`}>
      <motion.svg
        viewBox="0 0 1440 60"
        className="absolute bottom-0 w-full"
        initial={{ x: '-10%' }}
        whileInView={{ x: '0%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <motion.path
          d="M0,30 C360,80 720,0 1080,30 C1260,45 1380,50 1440,30 L1440,60 L0,60 Z"
          fill={color}
          fillOpacity={0.15}
          animate={{
            d: [
              'M0,30 C360,80 720,0 1080,30 C1260,45 1380,50 1440,30 L1440,60 L0,60 Z',
              'M0,35 C360,60 720,20 1080,35 C1260,40 1380,45 1440,35 L1440,60 L0,60 Z',
              'M0,30 C360,80 720,0 1080,30 C1260,45 1380,50 1440,30 L1440,60 L0,60 Z',
            ],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>
    </div>
  )
}
