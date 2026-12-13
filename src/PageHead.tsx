import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import Nav from './Nav'
import { EASE } from './links'

/**
 * Header for inner pages: the hero's frame and notch nav on a night ground.
 * A photo, when given, sits on the right; the title stays bottom-left over its empty side.
 */
export default function PageHead({
  label,
  title,
  intro,
  photo,
}: {
  label: string
  title: string
  intro?: ReactNode
  photo?: string
}) {
  return (
    <header className="page-head">
      <Nav />
      {photo && (
        <>
          <img className="page-head__photo" src={photo} alt="" width="2400" height="1600" />
          <div className="page-head__shade" aria-hidden="true" />
        </>
      )}
      <motion.div
        className="page-head__text"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
      >
        <p className="page-head__label">{label}</p>
        <h1 className="page-head__title">{title}</h1>
        {intro && <p className="page-head__intro">{intro}</p>}
      </motion.div>
    </header>
  )
}
