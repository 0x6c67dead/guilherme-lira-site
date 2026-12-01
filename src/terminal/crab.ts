// Arte do caranguejo do `sl` — separada dos componentes pro fast refresh.
export const CRAB_BODY = [" (\\/)     (\\/)", "  \\/  ___  \\/", "   \\_(o o)_/"]
// Duas posições de patas alternando a cada quadro = andando de lado.
export const CRAB_LEGS = [
  ["   /\\_/=\\_/\\", "  /  /   \\  \\"],
  ["   |\\_/=\\_/|", "   \\ \\   / /"],
]
export const CRAB_WIDTH = Math.max(...[...CRAB_BODY, ...CRAB_LEGS[0], ...CRAB_LEGS[1]].map((l) => l.length))
