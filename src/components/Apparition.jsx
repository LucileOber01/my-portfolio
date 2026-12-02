import { useEffect, useRef, useState } from 'react'
import { useJeu } from '../contexte/contextes'

/* Fait apparaître une section au scroll et, si demandé, débloque le succès associé. */
function Apparition({ children, succes }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const { debloquer } = useJeu()

  useEffect(() => {
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVisible(true)
          if (succes) debloquer(succes)
          observateur.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observateur.observe(ref.current)
    return () => observateur.disconnect()
  }, [succes, debloquer])

  return (
    <div
      ref={ref}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      }`}
    >
      {children}
    </div>
  )
}

export default Apparition
