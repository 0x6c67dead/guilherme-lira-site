import { MatrixRain } from "./components/MatrixRain"
import { SiteContent } from "./components/SiteContent"
import { Terminal } from "./components/Terminal"

function App() {
  return (
    <div className="relative h-dvh overflow-hidden">
      <div className="cyber-backdrop" aria-hidden="true" />
      <MatrixRain />
      <div className="scanline-sweep" aria-hidden="true" />
      <main className="relative z-10 flex h-full items-center justify-center p-3 sm:p-6">
        <Terminal />
      </main>
      <SiteContent />
    </div>
  )
}

export default App
