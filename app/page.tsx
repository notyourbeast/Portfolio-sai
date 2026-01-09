import Nav from '@/components/navigation/Nav'
import ScrollProgress from '@/components/ui/ScrollProgress'
import CursorFollower from '@/components/ui/CursorFollower'
import Hero from '@/components/sections/Hero'
import CapabilityZones from '@/components/sections/CapabilityZones'
import SelectedWork from '@/components/sections/SelectedWork'
import Research from '@/components/sections/Research'
import Principles from '@/components/sections/Principles'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main className="min-h-screen">
      <CursorFollower />
      <ScrollProgress />
      <Nav />
      <Hero />
      <CapabilityZones />
      <SelectedWork />
      <Research />
      <Principles />
      <Contact />
    </main>
  )
}

