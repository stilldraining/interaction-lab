import { confetti } from "@tsparticles/confetti"
import type { Engine } from "@tsparticles/engine"
import { loadSlim } from "@tsparticles/slim"

// tsParticles v4 has one shared engine per page, and plugins can only be
// registered before it initialises. A provider that loads only the slim bundle
// initialises it, after which confetti() fails ("Registration APIs must be
// called before engine initialization"). So register everything the page uses
// in the one provider init.
export async function initParticles(engine: Engine) {
  await Promise.all([loadSlim(engine), confetti.init()])
}
