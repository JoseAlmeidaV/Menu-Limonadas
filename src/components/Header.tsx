import { motion, useScroll, useTransform } from 'framer-motion'

export default function Header() {
  const { scrollY } = useScroll()
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ['rgba(253, 246, 232, 0.8)', 'rgba(253, 246, 232, 0.95)'],
  )
  const headerShadow = useTransform(
    scrollY,
    [0, 100],
    ['0px 0px 0px rgba(0,0,0,0)', '0px 4px 20px rgba(45,106,79,0.1)'],
  )
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.85])

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ backgroundColor: headerBg, boxShadow: headerShadow }}
      className="fixed top-0 z-50 w-full border-b border-white/40 backdrop-blur-lg"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <motion.a
          href="#"
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
          style={{ scale: logoScale }}
        >
          <motion.img
            src="/logo.png"
            alt="Limonadas"
            className="h-12 w-12 rounded-full object-cover shadow-md"
            whileHover={{ rotate: 10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          />
          <motion.span
            className="font-display text-xl font-bold text-tropical-blue text-shadow-lemon"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            LIMONADAS
          </motion.span>
        </motion.a>

        <nav className="hidden items-center gap-8 sm:flex">
          {['Menú', 'Nosotros' /* , 'Contacto' */].map((link) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="group relative font-body text-sm font-semibold text-tropical-green"
              whileHover={{ y: -3 }}
            >
              {link}
              <motion.span
                className="absolute -bottom-1 left-0 h-0.5 bg-tropical-blue"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        <motion.a
          href="#menu"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          animate={{
            boxShadow: [
              '0 4px 15px rgba(255,217,61,0.3)',
              '0 6px 25px rgba(255,217,61,0.5)',
              '0 4px 15px rgba(255,217,61,0.3)',
            ],
          }}
          transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
          className="rounded-full bg-lemon px-5 py-2 font-display text-sm font-bold text-tropical-green"
        >
          Ver Menú
        </motion.a>
      </div>
    </motion.header>
  )
}
