import { useEffect, useState } from 'react'
import EnvelopeIntro from './components/EnvelopeIntro'
import Experience from './components/Experience'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [introGone, setIntroGone] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('locked', !opened)
  }, [opened])

  useEffect(() => {
    const preventGesture = (event) => event.preventDefault()
    const preventPinch = (event) => {
      if (event.touches && event.touches.length > 1) event.preventDefault()
    }

    document.addEventListener('gesturestart', preventGesture, { passive: false })
    document.addEventListener('gesturechange', preventGesture, { passive: false })
    document.addEventListener('touchmove', preventPinch, { passive: false })

    return () => {
      document.removeEventListener('gesturestart', preventGesture)
      document.removeEventListener('gesturechange', preventGesture)
      document.removeEventListener('touchmove', preventPinch)
    }
  }, [])

  const replay = () => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setOpened(false)
    setIntroGone(false)
  }

  return (
    <>
      {!introGone && (
        <EnvelopeIntro onReveal={() => setOpened(true)} onDone={() => setIntroGone(true)} />
      )}

      <Experience onReplay={replay} />
    </>
  )
}
