import { About, Capabilities, Contact, Credentials, FAQ, Hero, HowIWork, Projects } from '@/components/portfolio'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return <div id="top"><SiteHeader /><main className="container"><Hero /><Credentials /><About /><Capabilities /><HowIWork /><Projects /><FAQ /><Contact /></main><footer className="site-footer"><div className="container footer-inner"><span>© 2026 Brandon · Created by Vision to Site · Free to read</span><a href="#top">Back to top ↑</a></div></footer></div>
}
