import { ActivityTicker } from './sections/ActivityTicker'
import { ClosingCta } from './sections/ClosingCta'
import { Community } from './sections/Community'
import { Conference } from './sections/Conference'
import { Hero } from './sections/Hero'
import { Pathway } from './sections/Pathway'
import { Programs } from './sections/Programs'
import { SiteFooter } from './sections/SiteFooter'
import { SiteHeader } from './sections/SiteHeader'
import { Tools } from './sections/Tools'

function App() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ActivityTicker />
        <Programs />
        <Tools />
        <Pathway />
        <Community />
        <Conference />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
