export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="font-mono text-sm text-(--color-violet) [text-shadow:0_0_12px_var(--color-violet-soft)]">
        01. sobre
      </h2>
      <h3 className="mt-2 text-3xl font-bold">Quem é o CrabG</h3>
      {/* TODO(guilherme): escrever a bio real — trajetória, FH Data, o que te trouxe
          pra dev/segurança, e o toque pessoal (Pernambuco, mangue, etc). Texto
          abaixo é um rascunho de estrutura, não publicar como está. */}
      <div className="mt-6 max-w-3xl space-y-4 rounded-md border border-(--color-border) bg-(--color-surface) p-6 text-(--color-ink-muted)">
        <p>
          Sou desenvolvedor full-stack e hoje também atuo na coordenação de
          projetos e na arquitetura das soluções — do desenho do sistema ao
          deploy, passando por frontend, backend e banco de dados. Gosto de
          entender como as coisas funcionam por baixo do capô, e é esse
          instinto que me levou a estudar segurança ofensiva e defensiva por
          conta própria: reimplementar protocolos na mão, pensar como um
          atacante antes de desenhar a defesa.
        </p>
        <p>
          Na infraestrutura, me divido entre provisionamento de ambientes e
          orquestração de containers com Kubernetes — do meu próprio setup em
          Arch Linux a clusters usados em projetos reais. Pra mim, arquitetura,
          segurança e infra entram desde o primeiro desenho do sistema, não
          como etapa separada depois que o código já está pronto.
        </p>
        <p>
          O apelido CrabG vem do mangue de Pernambuco, onde cresci — o
          caranguejo é teimoso, anda de lado quando precisa, mas sempre
          chega no destino. É assim que encaro aprender algo novo.
        </p>
        <p>
          O plano daqui pra frente é simples: continuar construindo, documentar
          o que estudo e, com o tempo, levar isso pra fora — comunidade, blog,
          talvez uma palestra.
        </p>
      </div>
    </section>
  )
}
