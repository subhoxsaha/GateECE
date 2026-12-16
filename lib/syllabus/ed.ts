import type { Subject } from '../types';

export const SUBJECT_ED: Subject = {
  id: 'sub-ed',
  code: 'ED',
  title: 'Electronic Devices',
  examWeightPercent: 10,
  overview:
    'Electronic Devices accounts for ~10% of GATE ECE and relies on physical intuition backed by exact quantitative formulas. Starting from crystal structures, quantum energy bands, and Fermi-Dirac statistics, the curriculum progresses through Drift-Diffusion & Hall Effect, Excess Carrier Continuity, PN Junction Electrostatics, Special Optoelectronic/Tunnel Diodes, BJT Physics, MOS Capacitors & MOSFET Scaling, and Integrated Circuit Fabrication basics.',
  chapters: [
    {
      id: 'ch-ed-semi',
      subjectId: 'sub-ed',
      title: 'Crystal Lattice, Energy Bands & Carrier Transport',
      order: 1,
      topics: [
        {
          id: 'top-ed-bands',
          subjectId: 'sub-ed',
          chapterId: 'ch-ed-semi',
          title: 'Energy Bands, Fermi-Dirac Statistics, Doping & Equilibrium',
          keyFormulaLatex: 'n_0 p_0 = n_i^2 = N_c N_v e^{-E_g / (kT)}, \\quad n_0 = n_i e^{(E_F - E_i)/(kT)}',
          keyFormulaCaption: 'Mass action law and non-degenerate equilibrium electron density',
          summary:
            'Zero-to-hero semiconductor physics: covalent bonds, direct vs indirect E-k bandgaps, effective mass, density of states, Fermi-Dirac probability, doping, compensation, and charge neutrality.',
          theoryOverview:
            'Semiconductor physics starts with periodic crystal lattices (diamond cubic for Si/Ge, zinc-blende for GaAs) forming allowed valence and conduction energy bands separated by forbidden bandgap E_g. In direct-bandgap semiconductors (GaAs, GaN), the conduction-band minimum and valence-band maximum align at k = 0, enabling efficient photon emission for LEDs and lasers; in indirect semiconductors (Si, Ge), momentum conservation requires lattice phonons.\n\nMobile carrier densities integrate Density of States N(E) weighted by Fermi-Dirac occupancy probability f(E) = 1 / [1 + exp((E − E_F)/kT)]. Introducing Group-V donors (P, As, Sb) creates n-type silicon and pulls E_F upward toward E_c, while Group-III acceptors (B, Ga, In) create p-type silicon and push E_F toward E_v while preserving np = n_i² identically in thermal equilibrium.',
          keyTakeaways: [
            'At 300 K, thermal voltage V_T = kT/q ≈ 25.85 mV (~26 mV), Silicon E_g = 1.12 eV, n_i ≈ 1.5 × 10¹⁰ cm⁻³, GaAs E_g = 1.42 eV (direct).',
            'In thermal equilibrium across ANY junction or non-uniformly doped bar, the Fermi level E_F MUST be spatially flat (constant) everywhere.',
            'Raising temperature eventually overwhelms extrinsic doping (intrinsic runaway) as n_i grows exponentially as T^{3/2} exp(−E_g/2kT).',
          ],
          commonPitfalls: [
            'Approximating n ≈ N_D when doping N_D is comparable to n_i (or at elevated temperature): always use exact charge neutrality n = ½(N_D−N_A) + √[(½(N_D−N_A))² + n_i²]!',
            'Confusing Fermi-Dirac energy sign: at E = E_F, occupancy probability is ALWAYS exactly 0.5 regardless of temperature (for T > 0 K).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ed-b1',
              label: 'Direct vs indirect E-k diagrams & effective mass m*',
              explanation:
                'Near band extrema, E(k) approximates a parabola E = E_c + ℏ²k²/(2m*_n), defining curvature effective mass m* = ℏ² / (d²E/dk²). Narrow steep valleys yield small m* and high carrier mobility μ = qτ_c/m*. Indirect bandgaps (Si, Ge) dissipate electron-hole recombination energy primarily as heat (phonons).',
              formulaLatex: 'm^* = \\frac{\\hbar^2}{d^2 E / dk^2}, \\quad \\lambda_{\\text{emit}}(\\mu\\text{m}) = \\frac{1.24}{E_g(\\text{eV})}',
              examTip:
                'Because electron effective mass is smaller than heavy-hole effective mass, μ_n (~1350 cm²/V·s in Si) is ~3× larger than μ_p (~480 cm²/V·s).',
            },
            {
              id: 'chk-ed-b2',
              label: 'Fermi-Dirac statistics, Boltzmann tail & Fermi level shifts',
              explanation:
                'Fermi-Dirac probability f(E) = 1 / [1 + e^{(E−E_F)/kT}] simplifies to Maxwell-Boltzmann e^{−(E−E_F)/kT} when (E − E_F) > 3kT (non-degenerate limit). Doping shifts E_F logarithmically: E_F − E_i = kT ln(N_D/n_i) for n-type, and E_i − E_F = kT ln(N_A/n_i) for p-type.',
              formulaLatex: 'f(E) = \\frac{1}{1 + e^{(E - E_F)/(kT)}}, \\quad E_F - E_i = kT \\ln\\!\\left(\\frac{n_0}{n_i}\\right)',
              examTip:
                'Hole non-occupancy at valence edge E_v is 1 − f(E) ≈ exp[−(E_F − E)/kT] by electron-hole symmetry.',
            },
            {
              id: 'chk-ed-b3',
              label: 'Compensation doping, charge neutrality & temperature regimes',
              explanation:
                'Equilibrium charge neutrality requires positive charge (p₀ + N_D⁺) to equal negative charge (n₀ + N_A⁻). At room temperature (complete ionization), substituting p₀ = n_i²/n₀ yields the exact quadratic formula for compensated semiconductors containing both N_D and N_A. Freeze-out occurs at cryogenic T (<100 K); extrinsic plateau spans ~200–450 K; intrinsic regime dominates above ~500 K.',
              formulaLatex: 'n_0 + N_A = p_0 + N_D \\implies n_0 = \\frac{N_D - N_A}{2} + \\sqrt{\\left(\\frac{N_D - N_A}{2}\\right)^2 + n_i^2}',
              examTip:
                'Adding equal donors and acceptors (N_D = N_A) restores intrinsic carrier counts n = p = n_i while still degrading carrier mobility μ via ionized impurity scattering!',
            },
          ],
          resources: [
            { id: 'res-ed-b1', title: 'Energy Bands & Carrier Equilibrium.pdf', kind: 'pdf', ref: 'PDF Library · ED-00', pages: '15 pages' },
          ],
        },
        {
          id: 'top-ed-carriers',
          subjectId: 'sub-ed',
          chapterId: 'ch-ed-semi',
          title: 'Carrier Transport (Drift, Diffusion), Hall Effect & Continuity',
          keyFormulaLatex: 'n \\cdot p = n_i^2, \\quad J_n = q\\mu_n n E + q D_n \\frac{dn}{dx}',
          keyFormulaCaption: 'Mass action law and electron drift-diffusion current density',
          summary:
            'Drift conductivity, mobility temperature/doping dependence, Einstein diffusion relation, Hall coefficient, excess carrier lifetime, quasi-Fermi levels & continuity PDE.',
          theoryOverview:
            'Outside equilibrium, current moves through semiconductors via electric-field drift (proportional to mobility μ) and concentration-gradient diffusion (proportional to diffusivity D), coupled universally by the Einstein relation D/μ = kT/q. Total drift conductivity σ = q(nμ_n + pμ_p) drops at very high temperature (phonon scattering) and very high doping (ionized impurity scattering).\n\nUnder optical excitation or junction injection, excess electrons Δn and holes Δp recombine exponentially with minority lifetime τ and diffuse across characteristic diffusion length L = √(Dτ). Splitting equilibrium E_F into separate electron and hole quasi-Fermi levels E_Fn and E_Fp quantifies non-equilibrium carrier products cleanly.',
          keyTakeaways: [
            'Note the sign difference in diffusion currents: J_n,diff = +q D_n (dn/dx) whereas J_p,diff = −q D_p (dp/dx).',
            'Minimum conductivity occurs NOT at exact intrinsic n = p = n_i, but slightly p-type at n = n_i√(μ_p/μ_n) because μ_n ≠ μ_p.',
            'In an open-circuited bar with non-uniform doping N_D(x) in equilibrium, J_n = 0 builds an internal field E(x) = −(V_T / n(x)) dn/dx.',
          ],
          commonPitfalls: [
            'Using majority carrier concentration instead of minority carrier concentration in steady-state excess recombination Δp / τ_p.',
            'Confusing Hall voltage polarity between p-type (V_H positive along E_y = v_x B_z? Check cross product F = q(v × B)!) and n-type bars.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ed-1',
              label: 'Drift velocity, velocity saturation & minimum conductivity',
              explanation:
                'Low-field drift velocity v_d = ±μ E saturates near v_sat ≈ 10⁷ cm/s in silicon at high fields (~10⁴ V/cm). Conductivity σ = q(nμ_n + n_i²μ_p/n) is minimized by setting dσ/dn = 0, giving σ_min = 2 q n_i √(μ_n μ_p) at n = n_i√(μ_p/μ_n).',
              formulaLatex: '\\sigma = q(n\\mu_n + p\\mu_p), \\quad \\sigma_{\\min} = 2 q n_i \\sqrt{\\mu_n \\mu_p}',
              examTip:
                'Remember that raising temperature slightly in a doped extrinsic wafer actually lowers conductivity first (because phonon scattering reduces μ while n stays pinned at N_D)!',
            },
            {
              id: 'chk-ed-2',
              label: 'Diffusion current, Einstein relation & Hall coefficient',
              explanation:
                'Einstein relation couples diffusivity and mobility: D_n/μ_n = D_p/μ_p = V_T = kT/q (~25.85 mV at 300 K). In a Hall bar carrying current I_x under magnetic field B_z, Lorentz force builds transverse Hall voltage V_H = (I_x B_z R_H) / t along y. Hall coefficient R_H = −1/(qn) for strongly n-type, +1/(qp) for strongly p-type, and q(pμ_p² − nμ_n²)/[q(pμ_p + nμ_n)]² in mixed samples.',
              formulaLatex: '\\frac{D}{\\mu} = \\frac{kT}{q}, \\quad R_H = \\frac{E_y}{J_x B_z} \\approx -\\frac{1}{qn}\\text{ (n-type)}',
              examTip:
                'Given resistivity ρ and Hall coefficient R_H, Hall mobility equals μ_H = |R_H| / ρ = σ |R_H|.',
            },
            {
              id: 'chk-ed-3',
              label: 'Continuity equation, excess carrier lifetime & quasi-Fermi levels',
              explanation:
                'Under steady-state low-level injection (Δp ≪ n₀), the minority-carrier continuity equation simplifies to D_p (d²Δp/dx²) = Δp / τ_p, yielding exponential decay Δp(x) = Δp(0) e^{−x/L_p} with diffusion length L_p = √(D_p τ_p). After turning off uniform illumination at t = 0, excess carriers decay in time as Δp(t) = Δp(0) e^{−t/τ_p}. Quasi-Fermi levels E_Fn and E_Fp split such that n·p = n_i² exp[(E_Fn − E_Fp)/kT].',
              formulaLatex: 'L_p = \\sqrt{D_p \\tau_p}, \\quad \\Delta p(x) = \\Delta p(0) e^{-x/L_p}, \\quad n\\cdot p = n_i^2 e^{(E_{Fn}-E_{Fp})/kT}',
              examTip:
                'Watch the units of optical generation rate G_L (cm⁻³ s⁻¹): steady-state uniform excess concentration is simply Δn = Δp = G_L × τ.',
            },
          ],
          resources: [
            { id: 'res-ed-1', title: 'Semiconductor Formulas.pdf', kind: 'pdf', ref: 'PDF Library · ED-01', pages: '16 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ed-pn',
      subjectId: 'sub-ed',
      title: 'PN Junctions & Special Semiconductor Diodes',
      order: 2,
      topics: [
        {
          id: 'top-ed-pn',
          subjectId: 'sub-ed',
          chapterId: 'ch-ed-pn',
          title: 'PN Junction Electrostatics, I-V, Depletion & Diffusion Capacitance',
          keyFormulaLatex: 'V_{bi} = V_T \\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right), \\quad I = I_0\\left(e^{V_D / (\\eta V_T)} - 1\\right)',
          keyFormulaCaption: 'Built-in potential and Shockley diode equation',
          summary:
            'Space-charge Poisson analysis, built-in voltage, abrupt vs graded junctions, Shockley forward/reverse I-V, small-signal conductance, C_j vs C_d, and breakdown.',
          theoryOverview:
            'Bringing p-type and n-type silicon into metallurgical contact drives majority diffusion until exposed donor/acceptor ions build an internal electric field that halts net equilibrium flow. Integrating Poisson’s equation dE/dx = ρ/ε_s reveals a triangular field profile peaking at x = 0 with |E_max| = 2(V_bi + V_R)/W, while depletion depths share charge equally (N_A x_p = N_D x_n).\n\nApplying forward bias lowers the barrier, injecting exponential excess minority carriers across the depletion edges (law of the junction) to yield Shockley’s diode current and charge-storage diffusion capacitance C_d = τ_T I_D / (η V_T). Under reverse bias, widening W modulates voltage-variable depletion capacitance C_j = ε_s A / W (varactor action) until Zener tunneling or Avalanche impact multiplication triggers breakdown.',
          keyTakeaways: [
            'Depletion region penetrates predominantly into the LIGHTLY doped side (x_p / x_n = N_D / N_A); for a one-sided p⁺-n junction, W ≈ √(2ε_s(V_bi + V_R)/(q N_D)).',
            'Plot of 1/C_j² vs reverse bias V_R is a straight line for abrupt step junctions with x-intercept at −V_bi and slope inversely proportional to doping!',
            'Silicon forward voltage V_D drops ~−2 mV/°C at constant current; reverse saturation current I₀ approximately doubles every +10 °C.',
          ],
          commonPitfalls: [
            'Using diffusion capacitance C_d under reverse bias or depletion capacitance C_j alone under strong forward bias: forward bias is dominated by huge C_d, reverse bias by C_j.',
            'Confusing Zener breakdown (narrow heavily doped junction, negative dV_Z/dT, V_Z < 5 V) with Avalanche breakdown (lightly doped, positive dV_BR/dT, V_BR > 7 V).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ed-pn1',
              label: 'Poisson electrostatics, V_bi, x_p/x_n ratio & peak electric field',
              explanation:
                'Equilibrium contact potential V_bi = V_T ln(N_A N_D / n_i²) cannot exceed bandgap E_g/q for non-degenerate doping. Depletion edges extend x_p = W·N_D/(N_A+N_D) and x_n = W·N_A/(N_A+N_D). Peak field magnitude at x = 0 equals |E_max| = q N_D x_n / ε_s = 2(V_bi + V_R)/W.',
              formulaLatex: 'W = \\sqrt{\\frac{2\\epsilon_s}{q}\\left(\\frac{1}{N_A} + \\frac{1}{N_D}\\right)(V_{bi} + V_R)}, \\quad |E_{\\max}| = \\frac{2(V_{bi}+V_R)}{W}',
              examTip:
                'Watch capacitance scaling: abrupt junctions obey C_j ∝ (V_bi + V_R)^{−1/2}, whereas linearly graded junctions obey C_j ∝ (V_bi + V_R)^{−1/3}.',
            },
            {
              id: 'chk-ed-pn2',
              label: 'Shockley diode law, dynamic resistance r_d, C_j & C_d',
              explanation:
                'Ideal diode equation I = I₀(e^{V/(ηV_T)} − 1) uses ideality factor η = 1 (diffusion dominated) to 2 (recombination dominated). Small-signal AC dynamic resistance in forward bias is r_d = (η V_T) / I_D (e.g., ~26 Ω at 1 mA, η = 1). Diffusion capacitance C_d = τ_T I_D / (η V_T) scales linearly with forward current.',
              formulaLatex: 'r_d = \\frac{\\eta V_T}{I_D}, \\quad C_d = \\frac{\\tau_T I_D}{\\eta V_T}, \\quad C_j = \\frac{\\epsilon_s A}{W}',
              examTip:
                'In reverse bias, small-signal diode admittance consists strictly of C_j in parallel with large leakage resistance r_r.',
            },
            {
              id: 'chk-ed-pn3',
              label: 'Zener vs Avalanche breakdown & temperature coefficients',
              explanation:
                'High electric field > ~10⁶ V/cm rips valence electrons across narrow junctions directly via quantum Zener tunneling (V_Z < 5 V, negative TC because bandgap shrinks slightly as T rises). In wider lightly doped junctions, accelerated carriers trigger impact ionization (Avalanche, V_BR > 7 V, positive TC because higher lattice scattering shortens mean free path).',
              formulaLatex: '\\text{Zener (}\\!V_Z < 5\\text{ V): }\\frac{dV_Z}{dT} < 0, \\quad \\text{Avalanche (}\\!V_Z > 7\\text{ V): }\\frac{dV_Z}{dT} > 0',
              examTip:
                'Around V_Z ≈ 5.6 V, Zener and Avalanche effects coexist, giving near-zero temperature coefficient for precision voltage references!',
            },
          ],
          resources: [
            { id: 'res-ed-pn1', title: 'PN Junction Electrostatics.pdf', kind: 'pdf', ref: 'PDF Library · ED-02A', pages: '16 pages' },
          ],
        },
        {
          id: 'top-ed-opto',
          subjectId: 'sub-ed',
          chapterId: 'ch-ed-pn',
          title: 'Metal-Semiconductor Junctions, Tunnel, LED, Laser, PIN & Solar Cell',
          keyFormulaLatex: 'V_{oc} \\approx V_T \\ln\\!\\left(1 + \\frac{I_L}{I_0}\\right), \\quad \\text{FF} = \\frac{V_m I_m}{V_{oc} I_{sc}}',
          keyFormulaCaption: 'Solar cell open-circuit voltage and fill factor efficiency metric',
          summary:
            'Schottky barrier vs ohmic contacts, degenerate Tunnel diode NDR, LED/Laser direct-bandgap emission, Photodiode/PIN/APD quantum efficiency, and Solar cells.',
          theoryOverview:
            'Beyond standard rectifiers, specialized junctions tailor barrier height, doping degeneracy, and optical interaction. Metal-semiconductor contacts form rectifying Schottky diodes (majority-carrier conduction, zero minority storage delay, ultra-fast switching, lower V_on ~0.3–0.4 V) when φ_M > φ_S (for n-type), or non-rectifying Ohmic contacts when φ_M < φ_S or heavily doped tunneling contacts are used.\n\nDegenerate p⁺-n⁺ Tunnel diodes pull E_F inside the bands, yielding Esaki negative differential resistance (NDR). Optoelectronic devices convert between electrons and photons: LEDs use spontaneous direct-bandgap recombination, Lasers require population inversion and optical cavity feedback, Photodiodes/PIN/APDs operate in the 3rd quadrant under reverse bias, and Solar cells harvest power in the 4th quadrant.',
          keyTakeaways: [
            'Schottky diodes are majority-carrier devices—their reverse recovery time t_rr is virtually zero compared to PN diodes!',
            'A solar cell operates in the 4th quadrant (positive V, negative conventional current entering p-side, delivering V·I power); photodiodes work in the 3rd quadrant (reverse biased for wide depletion & speed).',
            'Quantum efficiency η_q = (electrons collected / incident photons) ties to Responsivity R (A/W) = η_q · q λ / (hc) ≈ η_q · λ(μm) / 1.24.',
          ],
          commonPitfalls: [
            'Confusing Ohmic contact requirement on n-type (φ_M < φ_S) with p-type (φ_M > φ_S) work-function inequalities.',
            'Using indirect-bandgap silicon formulas for high-efficiency LED emission—practical LEDs require direct-bandgap III-V alloys.',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-ed-op1',
              label: 'Schottky barrier height, thermionic emission & Ohmic contacts',
              explanation:
                'Ideal Schottky barrier height for n-type semiconductor equals φ_Bn = φ_M − χ_S (metal work function minus semiconductor electron affinity). Majority electrons surmount the barrier via thermionic emission with near-unity ideality and negligible minority hole injection. Heavily doping the surface layer (n⁺⁺) lets carriers tunnel easily in both directions to guarantee an ohmic contact.',
              formulaLatex: '\\phi_{Bn} = \\phi_M - \\chi_S, \\quad q V_{bi} = \\phi_M - \\phi_S',
              examTip:
                'Because Schottky current relies on majority carriers over a lower barrier, saturation current I₀ is ~10⁴× higher than a silicon PN diode, giving lower forward turn-on (~0.3 V).',
            },
            {
              id: 'chk-ed-op2',
              label: 'Tunnel diode band diagram & LED / Laser optical devices',
              explanation:
                'In a degenerate p⁺-n⁺ tunnel diode, conduction band bottom on the n-side lies BELOW valence band top on the p-side in equilibrium. Slight forward bias aligns filled n-states with empty p-states (peak tunneling I_p at V_p); further bias misaligns bands into the valley I_v (Negative Differential Resistance region) before normal diffusion resumes.',
              formulaLatex: '\\lambda(\\mu\\text{m}) \\approx \\frac{1.24}{E_g(\\text{eV})}, \\quad \\mathcal{R}\\text{ (A/W)} = \\frac{\\eta_q \\lambda(\\mu\\text{m})}{1.24}',
              examTip:
                'Double-check Tunnel diode bias polarity: NDR occurs under small FORWARD bias between peak voltage V_p and valley voltage V_v!',
            },
            {
              id: 'chk-ed-op3',
              label: 'Photodiode, PIN, APD & Solar cell power efficiency',
              explanation:
                'Illuminating a PN junction adds reverse photocurrent I_L downward across the entire I-V curve: I = I₀(e^{V/V_T} − 1) − I_L. Setting I = 0 gives V_oc = V_T ln(1 + I_L/I₀); setting V = 0 gives I_sc = −I_L. Solar efficiency η = (FF · V_oc · I_sc) / P_in. PIN diodes insert an intrinsic i-layer to widen collection volume and cut junction capacitance.',
              formulaLatex: 'P_{\\max} = \\text{FF}\\cdot V_{oc}\\cdot I_{sc}, \\quad \\eta_{\\text{solar}} = \\frac{P_{\\max}}{P_{\\text{optical}}}',
              examTip:
                'Doubling sunlight intensity roughly doubles I_sc linearly, while V_oc grows only logarithmically!',
            },
          ],
          resources: [
            { id: 'res-ed-op1', title: 'Optoelectronics & Special Diodes.pdf', kind: 'pdf', ref: 'PDF Library · ED-02B', pages: '13 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ed-bjt',
      subjectId: 'sub-ed',
      title: 'Bipolar Junction Transistor (BJT) Physics',
      order: 3,
      topics: [
        {
          id: 'top-ed-bjt',
          subjectId: 'sub-ed',
          chapterId: 'ch-ed-bjt',
          title: 'BJT Carrier Injection, Current Gain, Early Effect & Breakdown',
          keyFormulaLatex: 'I_C = I_S e^{V_{BE}/V_T}\\left(1 + \\frac{V_{CE}}{V_A}\\right), \\quad \\beta = \\frac{\\alpha}{1 - \\alpha}',
          keyFormulaCaption: 'Forward-active BJT collector current with Early effect',
          summary:
            'Doping profile N_E ≫ N_B > N_C, Ebers-Moll model, emitter injection efficiency γ, base transport factor α_T, Early base-width modulation, punch-through & BV_CEO.',
          theoryOverview:
            'A Bipolar Junction Transistor stacks two back-to-back junctions separated by an ultra-thin base (W_B ≪ L_B). Under forward-active bias (EBJ forward, CBJ reverse), the heavily doped emitter injects electrons across the narrow lightly doped base where >98% diffuse cleanly into the collector depletion edge and sweep into the collector terminal. Current gain β = I_C / I_B stems from emitter injection efficiency γ and base transport factor α_T ≈ 1 − W_B²/(2L_B²).\n\nRaising collector-emitter bias V_CE widens the reverse-biased CBJ depletion layer into the base, narrowing neutral base width W_B (the Early effect) and creating finite collector output slope r_o ≈ V_A / I_C. At extreme V_CE, either neutral base collapses completely (punch-through) or open-base avalanche multiplication multiplies into BV_CEO = BV_CBO / (β + 1)^{1/n}.',
          keyTakeaways: [
            'Standard BJT doping hierarchy: N_E ≫ N_B > N_C (emitter highest for high γ; collector lightest for high CBJ breakdown voltage and wide depletion).',
            'Four operating modes by (EBJ, CBJ): Active (Fwd, Rev), Cutoff (Rev, Rev), Saturation (Fwd, Fwd), Reverse-Active (Rev, Fwd).',
            'Open-base breakdown BV_CEO is substantially LOWER than open-emitter BV_CBO because avalanche hole multiplication injects extra base current amplified by β!',
          ],
          commonPitfalls: [
            'Applying active-mode I_C = β I_B in Saturation! In Saturation, both junctions forward-conduct, forcing V_CE,sat ≈ 0.2 V and I_C / I_B < β_F.',
            'Reversing emitter and collector leads physically: because N_E ≫ N_C and areas differ, reverse gain β_R is tiny (typically 0.1–2 vs β_F ~50–200).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ed-bj1',
              label: 'Carrier profile, γ, base transport α_T & Ebers-Moll equations',
              explanation:
                'Common-base current gain α_F = γ · α_T · M_c, where γ ≈ 1 / [1 + (D_p N_B W_B)/(D_n N_E L_E)] improves as N_E / N_B increases, and α_T ≈ 1 − W_B² / (2 D_n τ_B) approaches 1 for narrow base W_B ≪ L_B. Common-emitter gain β_F = α_F / (1 − α_F). Minority excess triangle in active base stores base charge Q_B = I_C τ_F.',
              formulaLatex: '\\alpha_F = \\gamma \\alpha_T \\approx 1 - \\frac{W_B^2}{2 L_B^2} - \\frac{D_p N_B W_B}{D_n N_E L_E}, \\quad \\tau_F = \\frac{W_B^2}{2 D_n}',
              examTip:
                'High-frequency cutoff f_T = 1/(2π τ_ec) improves dramatically by shrinking base width W_B (τ_F scales as W_B²!).',
            },
            {
              id: 'chk-ed-bj2',
              label: 'Early effect (base-width modulation), output resistance & saturation',
              explanation:
                'Increasing reverse CBJ voltage V_CB narrows effective neutral base width W_B, steepening minority slope and boosting I_C linearly by (1 + V_CE / V_A). Output curves extrapolate backward to −V_A on the V_CE axis, giving Early resistance r_o = (V_A + V_CE) / I_C ≈ V_A / I_C. In saturation, offset voltage V_CE,sat = V_T ln[(1/α_R + (I_C/I_B)/β_R)/(1 − (I_C/I_B)/β_F)].',
              formulaLatex: 'r_o = \\frac{\\partial V_{CE}}{\\partial I_C} \\approx \\frac{V_A}{I_C}, \\quad I_E = I_B + I_C',
              examTip:
                'At fixed V_BE, Early effect raises collector current I_C slightly with V_CE; at fixed I_B, current gain β itself increases slightly!',
            },
            {
              id: 'chk-ed-bj3',
              label: 'Punch-through vs collector-emitter avalanche breakdown BV_CEO',
              explanation:
                'If lightly doped base depletes entirely to the emitter space-charge edge before avalanche voltage is reached, punch-through occurs (large barrier-lowering current surge). Otherwise, open-base breakdown obeys empirical Miller multiplication BV_CEO ≈ BV_CBO / (β + 1)^{1/n} (n ≈ 3–6), so higher-β BJTs suffer lower V_CE breakdown!',
              formulaLatex: 'BV_{CEO} \\approx \\frac{BV_{CBO}}{(\\beta + 1)^{1/n}} < BV_{CBO}',
              examTip:
                'Always check whether a problem specifies open-emitter (BV_CBO) or open-base (BV_CEO): BV_CEO is strictly smaller!',
            },
          ],
          resources: [
            { id: 'res-ed-bj1', title: 'BJT Device Physics.pdf', kind: 'pdf', ref: 'PDF Library · ED-03', pages: '15 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ed-mos',
      subjectId: 'sub-ed',
      title: 'MOS Capacitor, MOSFET Physics & IC Fabrication Basics',
      order: 4,
      topics: [
        {
          id: 'top-ed-mos',
          subjectId: 'sub-ed',
          chapterId: 'ch-ed-mos',
          title: 'MOS C-V Curves, MOSFET Regimes, Short-Channel Effects & IC Process',
          keyFormulaLatex: 'I_D = \\frac{1}{2}\\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_T)^2(1 + \\lambda V_{DS})',
          keyFormulaCaption: 'MOSFET saturation drain current with channel-length modulation',
          summary:
            'Flat-band voltage, MOS C-V (HF vs LF vs deep depletion), threshold voltage V_T, body effect, triode/saturation equations, channel-length modulation, DIBL, and IC fabrication steps.',
          theoryOverview:
            'The Metal-Oxide-Semiconductor (MOS) capacitor controls semiconductor surface band bending purely electrostatically across thin insulating oxide C_ox = ε_ox / t_ox. As gate voltage rises above flat-band V_FB on a p-type substrate, the surface transitions sequentially from hole accumulation (C = C_ox), through depletion (series combination C_ox || C_dep), into strong inversion when surface potential hits ψ_s = 2φ_F.\n\nAttaching n⁺ source and drain wells creates the NMOSFET: applying V_DS < V_GS − V_T drives triode resistive conduction until drain pinch-off at V_DS = V_GS − V_T locks current into saturation. Scaling gate lengths below sub-micron introduces short-channel effects—velocity saturation, DIBL, hot carriers, and subthreshold leakage—fabricated via crystal growth, oxidation, photolithography, ion implantation, and CVD.',
          keyTakeaways: [
            'High-frequency (MHz) MOS C-V stays pinned at minimum C_min = (C_ox || C_dep,max) in strong inversion because slow thermal generation cannot follow fast AC gate modulation.',
            'Reverse source-body bias V_SB > 0 widens bulk depletion charge and INCREASES NMOS threshold magnitude V_T via body coefficient γ.',
            'Subthreshold conduction (V_GS < V_T) varies exponentially with V_GS (~60 mV/decade ideal room-temperature swing, degraded by (1 + C_dep/C_ox)).',
          ],
          commonPitfalls: [
            'Confusing which end pinches off in saturation: the channel ALWAYS pinches off at the DRAIN terminal (never the source) when V_DS > V_GS − V_T!',
            'Reading Deal-Grove thermal oxidation: dry O₂ grows slower high-quality thin gate oxides; wet steam H₂O grows much thicker field oxides rapidly.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ed-m1',
              label: 'MOS energy bands, flat-band voltage V_FB & HF/LF C-V curves',
              explanation:
                'Flat-band voltage V_FB = φ_ms − Q_ox / C_ox compensates metal-semiconductor work-function difference and fixed oxide charge. In inversion (ψ_s ≥ 2φ_F), maximum depletion width locks at W_dm = √(4ε_s φ_F / (q N_A)) where bulk Fermi potential φ_F = V_T ln(N_A/n_i). Low-frequency C-V rises back to C_ox; high-frequency C-V stays flat at C_min = C_ox C_dep,min/(C_ox + C_dep,min).',
              formulaLatex: 'W_{dm} = \\sqrt{\\frac{4\\epsilon_s \\phi_F}{q N_A}}, \\quad V_T = V_{FB} + 2\\phi_F + \\frac{\\sqrt{2\\epsilon_s q N_A(2\\phi_F + V_{SB})}}{C_{ox}}',
              examTip:
                'Deep depletion occurs if gate bias sweeps faster than thermal generation time, dropping C below C_min!',
            },
            {
              id: 'chk-ed-m2',
              label: 'Gradual channel approximation: Cutoff, Triode & Saturation I-V',
              explanation:
                'Below threshold (V_GS < V_T), ideal MOSFET is in cutoff (subthreshold exponential tail). In linear triode (V_DS < V_GS − V_T), I_D = μ_n C_ox (W/L)[(V_GS − V_T)V_DS − V_DS²/2], acting as a voltage-controlled resistor R_on = 1 / [μ_n C_ox (W/L)(V_GS − V_T)] for tiny V_DS. At V_DS ≥ V_GS − V_T, pinch-off clamps channel voltage at drain to V_GS − V_T.',
              formulaLatex: 'I_{D,\\text{lin}} = k_n\\left[(V_{GS}-V_T)V_{DS} - \\frac{V_{DS}^2}{2}\\right], \\quad I_{D,\\text{sat}} = \\frac{k_n}{2}(V_{GS}-V_T)^2(1+\\lambda V_{DS})',
              examTip:
                'For PMOS devices, flip all inequalities: conduction turns ON when V_SG > |V_Tp|, triode has V_SD < V_SG − |V_Tp|, and saturation has V_SD ≥ V_SG − |V_Tp|.',
            },
            {
              id: 'chk-ed-m3',
              label: 'Body effect, channel-length modulation & short-channel scaling',
              explanation:
                'Body effect adds γ(√(2φ_F + V_SB) − √(2φ_F)) to V_T. Channel-length modulation parameter λ ≈ ΔL/(L·V_DS) creates finite saturation output resistance r_o = 1/(λ I_D). Short-channel MOSFETs experience Drain-Induced Barrier Lowering (DIBL, lowering V_T as V_DS rises), velocity saturation (making saturation current linear in V_GS − V_T rather than quadratic!), and subthreshold swing S = 60(1 + C_d/C_ox) mV/dec.',
              formulaLatex: '\\Delta V_T = \\gamma\\left(\\sqrt{2\\phi_F + V_{SB}} - \\sqrt{2\\phi_F}\\right), \\quad S \\ge 2.3\\frac{kT}{q}\\left(1 + \\frac{C_d}{C_{ox}}\\right)',
              examTip:
                'Look for velocity saturation vs long-channel cues: under velocity saturation, I_D,sat = W C_ox v_sat (V_GS − V_T) is LINEAR in overdrive (V_GS − V_T)!',
            },
            {
              id: 'chk-ed-m4',
              label: 'IC fabrication basics: Czochralski, oxidation, lithography & ion implant',
              explanation:
                'CMOS planar processing sequences single-crystal Czochralski wafer growth, Deal-Grove thermal SiO₂ growth (consuming ~44% silicon thickness relative to grown oxide), UV/EUV photolithography + etching, and selective doping via thermal diffusion (pre-deposition constant-surface erfc profile + drive-in Gaussian profile) or anisotropic ion implantation (Gaussian range R_p with straggle ΔR_p followed by rapid thermal anneal).',
              formulaLatex: 't_{\\text{Si consumed}} \\approx 0.44\\, t_{ox}, \\quad N(x) = N_p \\exp\\!\\left(-\\frac{(x - R_p)^2}{2\\Delta R_p^2}\\right)\\text{ (Implant)}',
              examTip:
                'Remember: ~44% of total grown SiO₂ thickness sits BELOW the original silicon surface, consuming pure silicon during thermal oxidation!',
            },
          ],
          resources: [
            { id: 'res-ed-2', title: 'MOSFET & IC Process Physics.pdf', kind: 'pdf', ref: 'PDF Library · ED-02', pages: '24 pages' },
          ],
        },
      ],
    },
  ],
};
