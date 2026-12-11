import { useEffect, useState } from 'react'
import EnvelopeIntro from './components/EnvelopeIntro'
import Experience from './components/Experience'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [introGone, setIntroGone] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('locked', !opened)
  }, [opened])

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
