import { useEffect, useState } from "react"
import { SiteContent } from "./components/SiteContent"
import { Terminal } from "./components/Terminal"
import { identity } from "./data/profile"
import { getInitialLang, LangContext, persistLang, type Lang } from "./i18n"

const META_DESCRIPTION: Record<Lang, string> = {
  pt: "Guilherme Lira (CrabG) — desenvolvedor full-stack e profissional de segurança ofensiva. Projetos, stack e estudos em dev e pentest.",
  en: "Guilherme Lira (CrabG) — full-stack developer and offensive security student. Projects, stack and studies in dev and pentesting.",
}

function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en"
    document.title = `${identity.name} · ${identity.alias}`
    document.querySelector('meta[name="description"]')?.setAttribute("content", META_DESCRIPTION[lang])
  }, [lang])

  function changeLang(next: Lang) {
    setLang(next)
    persistLang(next)
  }

  return (
    <LangContext value={lang}>
      <div className="h-dvh overflow-hidden bg-black">
        <main className="flex h-full p-2 sm:p-4">
          <Terminal lang={lang} onLangChange={changeLang} />
        </main>
        <SiteContent />
      </div>
    </LangContext>
  )
}

export default App
