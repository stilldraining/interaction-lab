import { dyno } from "@sparkjsdev/spark"

// Per-splat GPU effect, built once and driven by two uniforms:
// - a pulse ring that expands from the centre across the island, lifting and
//   lighting the splats it passes, like the Atlas "pulse rings" part;
// - a sway on everything above the ground line (the grass).
// Set the uniforms each frame, then call mesh.updateVersion().
export function createPulseModifier() {
  const time = dyno.dynoFloat(0)
  const pulse = dyno.dynoFloat(99) // seconds since the last pulse

  const modifier = dyno.dynoBlock({ gsplat: dyno.Gsplat }, { gsplat: dyno.Gsplat }, ({ gsplat }) => {
    const effect = new dyno.Dyno({
      inTypes: { gsplat: dyno.Gsplat, time: "float", pulse: "float" },
      outTypes: { gsplat: dyno.Gsplat },
      statements: ({ inputs, outputs }) =>
        dyno.unindentLines(`
          ${outputs.gsplat} = ${inputs.gsplat};
          vec3 c = ${inputs.gsplat}.center;

          // Grass sway: only splats above the flat top move.
          float above = smoothstep(0.13, 0.2, c.y);
          ${outputs.gsplat}.center.x += above * 0.012 * sin(${inputs.time} * 2.1 + c.z * 7.0);
          ${outputs.gsplat}.center.z += above * 0.008 * sin(${inputs.time} * 1.7 + c.x * 6.0);

          // Pulse ring travelling out at 0.9 units/s, fading over 1.6 s.
          float radius = ${inputs.pulse} * 0.9;
          float d = length(c.xz);
          float ring = exp(-pow((d - radius) / 0.07, 2.0)) * (1.0 - smoothstep(0.6, 1.6, ${inputs.pulse}));
          ${outputs.gsplat}.center.y += ring * 0.05;
          ${outputs.gsplat}.rgba.rgb += ring * vec3(0.35, 1.0, 0.55);
        `),
    })
    return { gsplat: effect.apply({ gsplat, time, pulse }).gsplat }
  })

  return { modifier, time, pulse }
}
