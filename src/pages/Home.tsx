import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import ShowcaseSection from '../components/ShowcaseSection'
import DisciplineSection from '../components/DisciplineSection'
import WorksSection from '../components/WorksSection'
import MotionSection from '../components/MotionSection'
import ExperimentSection from '../components/ExperimentSection'
import SkillsSection from '../components/SkillsSection'
import ContactSection from '../components/ContactSection'
import { ScrollTrigger } from '../lib/motion'
import { scrollToTarget } from '../lib/smooth'
import { site } from '../config/site'

export default function Home() {
  const { state } = useLocation()
  const section = (state as { section?: string } | null)?.section

  // 상세 페이지에서 메뉴·All works 로 돌아왔을 때 해당 섹션으로 이동
  useEffect(() => {
    document.title = site.title
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh()
      if (section) scrollToTarget(`#${section}`, true)
    }, 60)
    return () => window.clearTimeout(id)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main>
      <HeroSection />
      <DisciplineSection />
      <WorksSection />
      <MotionSection />
      <ExperimentSection />
      <ShowcaseSection />
      <SkillsSection />
      <ContactSection />
    </main>
  )
}
