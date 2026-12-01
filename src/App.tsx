import { SiteContent } from "./components/SiteContent"
import { Terminal } from "./components/Terminal"

function App() {
  return (
    <div className="h-dvh overflow-hidden bg-black">
      <main className="flex h-full p-2 sm:p-4">
        <Terminal />
      </main>
      <SiteContent />
    </div>
  )
}

export default App
