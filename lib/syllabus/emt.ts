import type { Subject } from '../types';

export const SUBJECT_EMT: Subject = {
  id: 'sub-emt',
  code: 'EMT',
  title: 'Electromagnetics',
  examWeightPercent: 8,
  overview:
    'Electromagnetics carries ~8% of GATE ECE weightage and tests crisp mastery of field theory and distributed wave propagation. Built from vector coordinate calculus and Electrostatics/Magnetostatics laws up through Maxwell’s Equations & Plane Waves, Transmission Lines & Smith Charts, Rectangular Waveguides & Optical Fibers, and Radiation & Antenna Arrays.',
  chapters: [
    {
      id: 'ch-emt-statics',
      subjectId: 'sub-emt',
      title: 'Vector Coordinates, Electrostatics & Magnetostatics',
      order: 1,
      topics: [
        {
          id: 'top-emt-statics',
          subjectId: 'sub-emt',
          chapterId: 'ch-emt-statics',
          title: 'Coordinate Systems, Gauss/Coulomb, Poisson/Laplace, Biot-Savart & Ampère',
          keyFormulaLatex: '\\oint_S \\mathbf{D}\\cdot d\\mathbf{S} = Q_{\\text{enc}}, \\quad \\oint_C \\mathbf{H}\\cdot d\\mathbf{l} = I_{\\text{enc}}',
          keyFormulaCaption: 'Gauss electrostatic flux law and Ampère circuital magnetostatic law',
          summary:
            'Zero-to-hero EM foundations: Cylindrical/Spherical vector ∇ operators, Coulomb/Gauss, capacitance, Poisson/Laplace uniqueness, Biot-Savart, Ampère, inductance & Faraday EMF.',
          theoryOverview:
            'Electromagnetics starts in 3D orthogonal coordinate frames—Cartesian (x, y, z), Cylindrical (ρ, φ, z), and Spherical (r, θ, φ)—where differential lengths, surface elements, and gradient/divergence/curl scale cleanly by Lamé metric factors (1, ρ, 1) and (1, r, r sinθ).\n\nElectrostatics solves symmetric charge distributions instantly via Gauss’s law ∯ D·dS = Q_enc and conservative scalar potential V (∇²V = −ρ_v/ε), storing energy w_e = ½ D·E and computing capacitances C = Q/V. Magnetostatics links steady currents to magnetic field H via Biot-Savart and Ampère’s circuital law, storing energy w_m = ½ B·H in self/mutual inductances until time-varying flux introduces motional/transformer Faraday EMF.',
          keyTakeaways: [
            'Static electric field due to infinite line charge ρ_L decays as 1/ρ (E = ρ_L / (2πε ρ) â_ρ); infinite surface sheet ρ_s creates UNIFORM distance-independent field E = ρ_s / (2ε) â_n!',
            'Spherical/cylindrical capacitance formulas: coaxial C/L = 2πε / ln(b/a); spherical C = 4πε / (1/a − 1/b).',
            'Method of Images replaces grounded PEC planes cleanly with symmetric opposite-sign mirror charges to satisfy V = 0 across the boundary.',
          ],
          commonPitfalls: [
            'Using spherical Divergence or Gradient formulas without the 1/r² or 1/(r sinθ) metric factors!',
            'Computing Faraday EMF e = −dΨ/dt without splitting transformer EMF (−∬ (∂B/∂t)·dS) and motional EMF (∮ (u × B)·dl) correctly on moving bars!',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-emt-st1',
              label: 'Cartesian, Cylindrical & Spherical coordinate transforms & ∇ operators',
              explanation:
                'Unit vector dot products convert Cartesian components cleanly into cylindrical (â_ρ, â_φ, â_z) or spherical (â_r, â_θ, â_φ). Remember spherical θ ∈ [0, π] measures colatitude from +z downward, while cylindrical/spherical φ ∈ [0, 2π) measures azimuth from +x counterclockwise. Divergence in spherical scales E_r by r² before ∂/∂r!',
              formulaLatex: '\\nabla \\cdot \\mathbf{A}_{\\text{sph}} = \\frac{1}{r^2}\\frac{\\partial(r^2 A_r)}{\\partial r} + \\frac{1}{r\\sin\\theta}\\frac{\\partial(\\sin\\theta\\, A_\\theta)}{\\partial \\theta} + \\frac{1}{r\\sin\\theta}\\frac{\\partial A_\\phi}{\\partial \\phi}',
              examTip:
                'Always check whether a symmetric field radial exponent 1/r² matches zero divergence outside origin: ∇·(r̂/r²) = 0 everywhere for r > 0!',
            },
            {
              id: 'chk-emt-st2',
              label: 'Gauss law, potential V, dielectric boundary & capacitance',
              explanation:
                'Gauss’s law solves point, line, cylinder, sheet, and sphere symmetries immediately without vector integration. Inside conductors E = 0; across linear dielectric ε_r, polarization vector P = ε₀ χ_e E leaves free bound surface charge ρ_ps = P·n̂. Force on capacitor plates pulls via −∇W_e (at constant Q) or +∇W_e (at constant V).',
              formulaLatex: '\\mathbf{D} = \\epsilon_0 \\mathbf{E} + \\mathbf{P} = \\epsilon_0 \\epsilon_r \\mathbf{E}, \\quad W_e = \\frac{1}{2}\\iiint \\mathbf{D}\\cdot\\mathbf{E}\\,dV',
              examTip:
                'When a dielectric slab fills HALF a parallel-plate capacitor in parallel (split plate area), add capacitances; when stacked in series (split separation), combine 1/C = 1/C₁ + 1/C₂!',
            },
            {
              id: 'chk-emt-st3',
              label: 'Biot-Savart, Ampère law, inductance, Lorentz force & Faraday EMF',
              explanation:
                'Infinite straight wire carries H = I/(2πρ) â_φ; inside uniform wire of radius a, H grows linearly Iρ/(2πa²); long solenoid has uniform interior H = n I â_z (0 outside). Magnetic Lorentz force F = q(E + v × B) does ZERO work by B alone (B ⊥ v). Coaxial external inductance per unit length equals L/l = (μ / 2π) ln(b/a) (notice L′·C′ = με universally!).',
              formulaLatex: 'd\\mathbf{H} = \\frac{I\\,d\\mathbf{l} \\times \\hat{a}_R}{4\\pi R^2}, \\quad L_{\\text{ext}}^{\\prime} C^{\\prime} = \\mu\\epsilon, \\quad \\mathcal{E} = -\\frac{d\\Phi_m}{dt}',
              examTip:
                'Verify L′·C′ = με = 1/v² across ANY uniform two-conductor TEM transmission line (coax, parallel wire, microstrip) to avoid re-deriving C′ or L′ separately!',
            },
          ],
          resources: [
            { id: 'res-emt-st1', title: 'Electrostatics & Magnetostatics.pdf', kind: 'pdf', ref: 'PDF Library · EMT-00', pages: '19 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-emt-waves',
      subjectId: 'sub-emt',
      title: 'Maxwell Equations & Uniform Plane Waves',
      order: 2,
      topics: [
        {
          id: 'top-emt-maxwell',
          subjectId: 'sub-emt',
          chapterId: 'ch-emt-waves',
          title: 'Maxwell Equations, Boundary Conditions, Skin Depth & Polarization',
          keyFormulaLatex: '\\nabla \\times \\mathbf{H} = \\mathbf{J} + \\frac{\\partial \\mathbf{D}}{\\partial t}, \\quad \\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}}',
          keyFormulaCaption: 'Ampere-Maxwell law with displacement current and good-conductor skin depth',
          summary:
            'Maxwell differential/integral laws, electromagnetic boundary conditions, Helmholtz wave equation, lossless/lossy media, skin depth, polarization, Poynting & Brewster angle.',
          theoryOverview:
            'Maxwell’s four equations unify time-varying electric and magnetic fields: Faraday’s law links changing magnetic flux to rotational E, while Ampère-Maxwell’s law inserts displacement current ∂D/∂t so charge continuity holds across open capacitors. In source-free linear isotropic media, eliminating curl yields the Helmholtz wave equation governing transverse electromagnetic (TEM) plane waves where E, H, and propagation unit vector â_k form a right-handed orthogonal triad â_k × E = η H.\n\nWave behavior hinges on loss tangent σ/(ωε): lossless dielectrics propagate unattenuated at v_p = 1/√(με), whereas good conductors (σ ≫ ωε) decay exponentially over skin depth δ = 1/√(πfμσ) with E leading H by 45°. At planar dielectric interfaces, continuous tangential fields produce Fresnel reflection coefficients, Total Internal Reflection, and zero-reflection Brewster polarization.',
          keyTakeaways: [
            'In ANY TEM uniform plane wave, E ⊥ H ⊥ â_k, with H = (1/η)(â_k × E) and time-average Poynting power flow S_avg = ½ Re(E × H*).',
            'Good conductor regime (σ/(ωε) ≫ 1): α ≈ β ≈ √(πfμσ) = 1/δ, intrinsic impedance η_c = (1 + j)/(σδ) ∠ 45°, and phase velocity v_p = ωδ.',
            'Total Internal Reflection occurs only from denser to rarer medium (n₁ > n₂) at θ_i ≥ θ_c = sin⁻¹(n₂/n₁); Brewster angle occurs for parallel (TM) polarization at tan θ_B = √(ε₂/ε₁).',
          ],
          commonPitfalls: [
            'Forgetting that oblique incidence Brewster angle (zero reflection) exists ONLY for parallel (TM) polarization in non-magnetic media (μ₁ = μ₂), NOT for perpendicular (TE) polarization!',
            'Determining circular polarization handedness (RHCP vs LHCP) without aligning thumb along +â_k: curl right-hand fingers along time rotation of E(t) at z = 0!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-em-t1',
              label: 'Maxwell differential/integral forms & displacement current',
              explanation:
                'Differential Maxwell laws (∇·D = ρ_v, ∇·B = 0, ∇×E = −∂B/∂t, ∇×H = J + ∂D/∂t) enforce charge conservation continuity ∇·J = −∂ρ_v/∂t. Displacement current density J_d = ∂D/∂t bridges open-circuit capacitor gaps seamlessly, equaling total terminal conduction current i(t).',
              formulaLatex: '\\nabla \\times \\mathbf{H} = \\mathbf{J}_c + \\frac{\\partial \\mathbf{D}}{\\partial t}, \\quad \\frac{J_c}{J_d} = \\frac{\\sigma}{\\omega \\epsilon}',
              examTip:
                'Inside a parallel-plate capacitor with leaky dielectric (σ, ε), conduction-to-displacement current ratio equals σ / (ωε) (loss tangent tan δ)!',
            },
            {
              id: 'chk-em-t2',
              label: 'Electromagnetic boundary conditions (dielectric & PEC)',
              explanation:
                'Across an interface with unit normal n̂ pointing from medium 2 into medium 1: tangential E is strictly continuous (E₁t = E₂t); normal D jumps by free surface charge n̂·(D₁ − D₂) = ρ_s; tangential H jumps by surface current n̂×(H₁ − H₂) = K; normal B is strictly continuous (B₁n = B₂n). Inside a perfect electric conductor (PEC), time-varying E = 0 and H = 0.',
              formulaLatex: 'E_{1t} = E_{2t}, \\quad \\hat{n} \\times (\\mathbf{H}_1 - \\mathbf{H}_2) = \\mathbf{K}, \\quad \\hat{n} \\cdot (\\mathbf{D}_1 - \\mathbf{D}_2) = \\rho_s',
              examTip:
                'If both media are charge-free, current-free lossless dielectrics (ρ_s = 0, K = 0), E₁t = E₂t, D₁n = D₂n, H₁t = H₂t, B₁n = B₂n hold simultaneously, yielding Snell-like refraction tan θ₁ / tan θ₂ = ε₁ / ε₂.',
            },
            {
              id: 'chk-emt-mx3',
              label: 'Plane waves in lossless/lossy media, skin depth & Poynting power',
              explanation:
                'General propagation constant γ = α + jβ = √(jωμ(σ + jωε)) reduces in good conductors (σ ≫ ωε) to α ≈ β ≈ 1/δ = √(πfμσ) with intrinsic impedance η_c = (1 + j)/(σδ) ∠ 45° and phase velocity v_p = ωδ. Time-average Poynting power flow equals S_avg = ½ Re(E × H*) decaying exponentially as e^{−2αz}.',
              formulaLatex: '\\mathbf{S}_{\\text{avg}} = \\frac{1}{2}\\operatorname{Re}(\\mathbf{E} \\times \\mathbf{H}^*) = \\frac{|\\mathbf{E}_0|^2}{2|\\eta|}\\cos\\theta_\\eta\\,e^{-2\\alpha z}\\hat{a}_k',
              examTip:
                'Check cos θ_η in lossy media! In lossless dielectrics θ_η = 0° so S_avg = |E₀|²/(2η), whereas in good conductors θ_η = 45°.',
            },
            {
              id: 'chk-emt-mx4',
              label: 'Wave polarization, normal incidence, TIR & Brewster angle',
              explanation:
                'Polarization traces E(t): linear if components are in phase (0°/180°); circular if equal amplitudes and ±90° phase difference; elliptical otherwise. At normal incidence between η₁ and η₂, Γ = (η₂ − η₁)/(η₂ + η₁), τ = 1 + Γ, and transmitted power fraction equals 1 − |Γ|². At oblique incidence in non-magnetic dielectrics, parallel (TM) polarization vanishes identically at Brewster angle θ_B = tan⁻¹(n₂/n₁).',
              formulaLatex: '\\Gamma = \\frac{\\eta_2 - \\eta_1}{\\eta_2 + \\eta_1}, \\quad \\theta_B = \\tan^{-1}\\!\\left(\\frac{n_2}{n_1}\\right), \\quad \\theta_c = \\sin^{-1}\\!\\left(\\frac{n_2}{n_1}\\right)',
              examTip:
                'At a normal air-to-PEC wall (η₂ = 0), Γ = −1 creates a pure standing wave with electric field E-nodes (zeros) at z = −m(λ/2) and magnetic H-maxima at the conductor surface!',
            },
          ],
          resources: [
            { id: 'res-em-m1', title: 'Maxwell & Plane Waves.pdf', kind: 'pdf', ref: 'PDF Library · EMT-02', pages: '18 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-emt-tline',
      subjectId: 'sub-emt',
      title: 'Transmission Lines & Smith Chart',
      order: 3,
      topics: [
        {
          id: 'top-emt-tline',
          subjectId: 'sub-emt',
          chapterId: 'ch-emt-tline',
          title: 'Distributed Parameters, Z_in, VSWR, Smith Chart & Stub Matching',
          keyFormulaLatex: '\\Gamma_L = \\frac{Z_L - Z_0}{Z_L + Z_0}, \\quad \\text{VSWR} = \\frac{1 + |\\Gamma_L|}{1 - |\\Gamma_L|}',
          keyFormulaCaption: 'Load reflection coefficient and voltage standing wave ratio',
          summary:
            'Lossless & distortionless lines (RLGC), reflection coefficient Γ, VSWR, input impedance Z_in, λ/4 and λ/2 sections, Smith chart rotations & single-stub matching.',
          theoryOverview:
            'Transmission lines guide TEM waves across distributed per-unit-length R, L, G, C parameters: characteristic impedance Z₀ = √[(R + jωL)/(G + jωC)] simplifies to real √(L/C) for lossless lines (R=G=0) and distortionless lines (RC = LG). Mismatched terminations Z_L ≠ Z₀ reflect backward power |Γ_L|², forming standing wave patterns with adjacent voltage maxima separated by λ/2 and adjacent max-to-min separated by λ/4.\n\nMoving a quarter wavelength λ/4 inverts normalized impedance (z_in = 1/z_L), enabling purely real load matching via Z₀ = √(R_in R_L). Graphical Smith charts map the entire passive Re(Z) ≥ 0 half-plane inside the unit circle |Γ| ≤ 1, turning stub matching and line transformations into compass rotations.',
          keyTakeaways: [
            'Lossless λ/4 transformer gives Z_in = Z₀² / Z_L (converting short ↔ open); λ/2 sections repeat Z_in = Z_L transparently regardless of Z₀!',
            'Distance between adjacent V_max and V_min is λ/4; distance between two successive V_max (or two V_min) is λ/2.',
            'Lossless power delivered to load equals P_inc(1 − |Γ_L|²); distortionless lines obey R/L = G/C giving α = √(RG) and frequency-independent Z₀ = √(L/C).',
          ],
          commonPitfalls: [
            'Rotating the wrong direction on a Smith Chart: moving TOWARD THE GENERATOR goes CLOCKWISE by 2βd = 4πd/λ; moving TOWARD THE LOAD goes COUNTERCLOCKWISE.',
            'Using R_L = V_max / I_max for load resistance! At a resistive load Z_L > Z₀, V_max sits at the load (Z_L = Z₀ · VSWR), whereas if Z_L < Z₀, V_min sits at the load (Z_L = Z₀ / VSWR).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-em-t3',
              label: 'RLGC parameters, distortionless condition & Z_in(l) formula',
              explanation:
                'Propagation constant γ = √[(R + jωL)(G + jωC)] and Z₀ = √[(R + jωL)/(G + jωC)]. Input impedance distance l from load is Z_in(l) = Z₀[Z_L + jZ₀ tan(βl)] / [Z₀ + jZ_L tan(βl)]. Short-circuited lossless stub has purely reactive Z_sc = jZ₀ tan(βl); open-circuited stub has Z_oc = −jZ₀ cot(βl).',
              formulaLatex: 'Z_{in}(l) = Z_0 \\frac{Z_L + jZ_0\\tan(\\beta l)}{Z_0 + jZ_L\\tan(\\beta l)}, \\quad Z_{\\lambda/4} = \\frac{Z_0^2}{Z_L}',
              examTip:
                'Identify unknown short/open lossless line length immediately from measured reactive input Z_sc and Z_oc: Z₀ = √(Z_sc · Z_oc) and tan²(βl) = −Z_sc / Z_oc!',
            },
            {
              id: 'chk-emt-tl2',
              label: 'VSWR, reflection coefficient, V_max/V_min & bounce diagrams',
              explanation:
                'VSWR = (1 + |Γ_L|)/(1 − |Γ_L|) ∈ [1, ∞). First V_min from load locates where 2βd_min − θ_L = π (so θ_L = ∠Γ_L = 2βd_min − π). For pulse step transients on transmission lines, voltage reflection coefficient at source Γ_S = (R_S − Z₀)/(R_S + Z₀) and load Γ_L trace step bounces cleanly every transit time τ = l / v_p.',
              formulaLatex: 'S = \\frac{1 + |\\Gamma_L|}{1 - |\\Gamma_L|}, \\quad P_{\\text{load}} = P^+\\left(1 - |\\Gamma_L|^2\\right)',
              examTip:
                'Notice voltage amplitude at V_max is V⁺(1 + |Γ_L|) and at V_min is V⁺(1 − |Γ_L|); maximum power along the line sets breakdown risk via |V_max|² / (2 Z₀ S).',
            },
            {
              id: 'chk-emt-tl3',
              label: 'Smith chart geometry, admittance & single-stub shunt matching',
              explanation:
                'One full 360° revolution around a Smith Chart spans λ/2 electrical length. Constant-r circles center at (r/(r+1), 0); constant-x arcs touch (1, 0). Stepping 180° diametrically across the origin converts normalized impedance z to admittance y = 1/z! Single-shunt-stub matching travels toward generator to the g = 1 circle where y_in = 1 + jb, then attaches a parallel short-stub of susceptance −jb.',
              formulaLatex: 'y_{\\text{in}}(d) = 1 + jb \\implies Y_{\\text{stub}} = -j b Y_0',
              examTip:
                'Every complex load hits the g = 1 circle TWICE per λ/2 rotation, giving two valid single-stub distance + length solutions!',
            },
          ],
          resources: [
            { id: 'res-em-t1', title: 'Transmission Lines & Smith Chart.pdf', kind: 'pdf', ref: 'PDF Library · EMT-01', pages: '23 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-emt-waveguides',
      subjectId: 'sub-emt',
      title: 'Waveguides, Cavity Resonators & Optical Fibers',
      order: 4,
      topics: [
        {
          id: 'top-emt-waveguides',
          subjectId: 'sub-emt',
          chapterId: 'ch-emt-waveguides',
          title: 'Rectangular Waveguide TE/TM Modes, Dispersion, Cavities & Fibers',
          keyFormulaLatex: 'f_{c,mn} = \\frac{v}{2}\\sqrt{\\left(\\frac{m}{a}\\right)^2 + \\left(\\frac{n}{b}\\right)^2}, \\quad \\text{NA} = \\sqrt{n_1^2 - n_2^2}',
          keyFormulaCaption: 'Rectangular waveguide cutoff frequency and step-index optical fiber NA',
          summary:
            'Parallel-plate & rectangular waveguide TE_mn/TM_mn modes, TE₁₀ dominant bandwidth, guide wavelength λ_g, v_p > c & v_g < c, η_TE/η_TM, cavity Q, and optical fiber NA/V-number.',
          theoryOverview:
            'Hollow single-conductor metallic waveguides cannot support static potential differences and therefore cannot sustain pure TEM waves. Instead, boundary reflections guide Transverse Electric (TE, E_z = 0) and Transverse Magnetic (TM, H_z = 0) modes strictly above modal cutoff frequency f_c,mn. Inside a standard broad-wall rectangular guide (a > b), TE₁₀ has the lowest cutoff v/(2a) and operates unimodally up to 2 f_c10 (when b ≤ a/2).\n\nAbove cutoff, waveguide dispersion stretches wavelength λ_g > λ and pushes phase velocity faster than light (v_p > v) while energy group velocity stays causal (v_g < v) such that v_p v_g = v². Dielectric optical fibers replace metal walls with Total Internal Reflection (n₁ > n₂), supporting single-mode propagation whenever normalized V-number stays below 2.405.',
          keyTakeaways: [
            'Dominant mode of a rectangular waveguide (a > b) is TE₁₀ (cutoff f_c = v/(2a), λ_c = 2a). Modes TE₀₀, TM₀₀, TM₁₀, and TM₀₁ DO NOT EXIST!',
            'Dispersion invariants for ANY hollow waveguide above cutoff (f > f_c): v_p v_g = v² (or c² in air), η_TE · η_TM = η², and v_g / v = λ / λ_g = √(1 − (f_c/f)²).',
            'Single-mode condition for step-index optical fiber: V = (2π a / λ)·NA < 2.405 (first zero of Bessel J₀).',
          ],
          commonPitfalls: [
            'Using TM₁₀ or TM₀₁ inside a rectangular waveguide: TM modes require BOTH m ≥ 1 AND n ≥ 1 (lowest TM mode is TM₁₁)!',
            'Confusing parallel-plate TEM capability (has TWO conductors so TEM f_c = 0 exists!) with hollow single-conductor rectangular/circular waveguides (zero TEM modes!).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-em-t4',
              label: 'Rectangular waveguide TE_mn/TM_mn cutoffs & dominant mode window',
              explanation:
                'Cross-section a × b (with a > b) sustains TE_mn (m, n ≥ 0, not both 0) and TM_mn (m, n ≥ 1) with cutoff f_c,mn = (v/2)√((m/a)² + (n/b)²). If b = a/2 (standard WR guide), order of cutoffs is TE₁₀ (v/2a) < TE₂₀ = TE₀₁ (v/a) < TE₁₁ = TM₁₁, giving a clean single-mode octave bandwidth [f_c10, 2f_c10].',
              formulaLatex: '\\lambda_{c,10} = 2a, \\quad f_{c,10} = \\frac{1}{2a\\sqrt{\\mu\\epsilon}}',
              examTip:
                'Notice degenerate modes (different mode indices sharing identical f_c): in a square guide (a = b), TE₁₀ and TE₀₁ are degenerate; in any guide, TE_mn and TM_mn (m,n ≥ 1) are always degenerate!',
            },
            {
              id: 'chk-emt-wg2',
              label: 'Guide wavelength λ_g, v_p, v_g, η_TE/η_TM & cavity resonators',
              explanation:
                'For f > f_c: β_g = β√(1 − (f_c/f)²), λ_g = λ/√(1 − (f_c/f)²), v_p = v/√(1 − (f_c/f)²) > v, and v_g = v√(1 − (f_c/f)²) < v. Wave impedances satisfy η_TE = η / √(1 − (f_c/f)²) > η and η_TM = η √(1 − (f_c/f)²) < η. Closing a rectangular guide of length d builds a cavity resonator with resonant frequency f_mnp = (v/2)√((m/a)² + (n/b)² + (p/d)²) where TE_101 is dominant for d > b.',
              formulaLatex: '\\lambda_g = \\frac{\\lambda}{\\sqrt{1 - (f_c/f)^2}}, \\quad \\eta_{TE}\\eta_{TM} = \\eta^2, \\quad v_p v_g = v^2',
              examTip:
                'Below cutoff (f < f_c), modes become evanescent with zero real power flow and attenuation α_g = (2π f_c / v)√(1 − (f/f_c)²).',
            },
            {
              id: 'chk-emt-wg3',
              label: 'Step-index & graded-index optical fibers: NA, acceptance & V-number',
              explanation:
                'Rays entering core n₁ from medium n₀ stay confined by cladding n₂ (< n₁) within acceptance cone half-angle θ_a where Numerical Aperture NA = n₀ sin θ_a = √(n₁² − n₂²) ≈ n₁ √(2Δ) for fractional index difference Δ = (n₁ − n₂)/n₁. Normalized frequency V = (2π a / λ)·NA determines total guided modes ≈ V²/2 (step-index) or V²/4 (parabolic graded-index), dropping to 1 mode when V < 2.405.',
              formulaLatex: '\\text{NA} = n_0\\sin\\theta_a = \\sqrt{n_1^2 - n_2^2}, \\quad V = \\frac{2\\pi a}{\\lambda}\\text{NA} < 2.405\\text{ (single-mode)}',
              examTip:
                'Check units carefully when computing V-number: a is core RADIUS (half the core diameter!), NOT full core diameter!',
            },
          ],
          resources: [
            { id: 'res-emt-wg1', title: 'Waveguides & Optical Fibers.pdf', kind: 'pdf', ref: 'PDF Library · EMT-03', pages: '17 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-emt-antennas',
      subjectId: 'sub-emt',
      title: 'Radiation & Antennas',
      order: 5,
      topics: [
        {
          id: 'top-emt-antennas',
          subjectId: 'sub-emt',
          chapterId: 'ch-emt-antennas',
          title: 'Dipoles, Directivity, Effective Aperture, Arrays & Friis Link',
          keyFormulaLatex: 'P_r = P_t G_t G_r \\left(\\frac{\\lambda}{4\\pi R}\\right)^2, \\quad G = \\frac{4\\pi}{\\lambda^2} A_{em}',
          keyFormulaCaption: 'Friis free-space transmission formula and antenna aperture equivalence',
          summary:
            'Retarded vector potential A, near vs far-field boundaries, Hertzian & λ/2 dipoles, R_rad, directivity D, gain G, effective aperture A_em, 2-element/N-element arrays & Friis link.',
          theoryOverview:
            'Antennas launch time-varying source currents via retarded magnetic vector potential A(r, t) into propagating far-field spherical waves beyond Fraunhofer distance r > 2D²/λ. In the far field, E_θ and H_φ stand mutually perpendicular and transverse to radial vector r̂ (E_θ / H_φ = η₀ ≈ 120π Ω), carrying real radiated power inversely as 1/r².\n\nFundamental dipole benchmarks anchor antenna engineering: the infinitesimal Hertzian dipole radiates a sin²θ pattern (D = 1.5, R_rad = 80π²(dl/λ)²), while the resonant half-wave dipole delivers D = 1.64 (2.15 dBi) and R_rad ≈ 73 Ω. Antenna arrays steer beam patterns constructively via array factor |AF(ψ)|, while Friis transmission computes free-space wireless link budgets.',
          keyTakeaways: [
            'Universal aperture-gain link holds for ANY antenna (wire or dish): A_em = (λ² / 4π) G (for isotropic radiator G = 1, A_em = λ²/(4π)).',
            'Benchmark values: Hertzian short dipole D = 1.5 (1.76 dBi), R_rad = 80π²(dl/λ)²; Half-wave λ/2 dipole D = 1.64 (2.15 dBi), R_rad ≈ 73 Ω; λ/4 monopole over infinite ground D = 3.28 (double D!), R_rad ≈ 36.5 Ω (half R_rad!).',
            'Array pattern equals Element Pattern × Array Factor (Pattern Multiplication Principle)!',
          ],
          commonPitfalls: [
            'Forgetting to halve radiation resistance and double directivity when converting a symmetric dipole above an infinite ground plane into a quarter-wave monopole!',
            'Plugging linear dBi gain directly into Friis formula instead of converting G = 10^{G_dBi / 10} first!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-em-t5',
              label: 'Retarded potential, far-field boundary & Hertzian / λ/2 dipoles',
              explanation:
                'Far-field radiation zone starts beyond r ≥ 2D²/λ (where phase error across aperture D falls below π/8). In far field, Hertzian dipole field decays as 1/r with normalized power pattern sin²θ and beam solid angle Ω_A = 8π/3 sr, yielding Directivity D = 4π/Ω_A = 1.5. Half-wave dipole current distribution cos(kz) sharpens pattern to [cos((π/2)cosθ)/sinθ]², raising D to 1.64.',
              formulaLatex: 'D = \\frac{4\\pi U_{\\max}}{P_{\\text{rad}}} = \\frac{4\\pi}{\\Omega_A}, \\quad R_{\\text{rad,Hertzian}} = 80\\pi^2\\left(\\frac{dl}{\\lambda}\\right)^2',
              examTip:
                'For narrow high-gain pencil beams with half-power beamwidths θ_1, θ_2 (radians), approximate D ≈ 4π / (θ₁ θ₂) ≈ 41253 / (HPBW_deg1 · HPBW_deg2)!',
            },
            {
              id: 'chk-emt-ant2',
              label: 'Antenna gain, radiation efficiency, effective length & Friis link',
              explanation:
                'Radiation efficiency η_r = R_rad / (R_rad + R_loss) links Power Gain G = η_r D. Effective aperture A_em = (λ²/4π)G receives maximum matched power P_r = S_inc · A_em. Combining transmit density S_inc = (P_t G_t)/(4πR²) with receive aperture gives Friis equation P_r = P_t G_t G_r (λ / 4πR)² (assuming polarization & impedance match!).',
              formulaLatex: 'G = \\eta_r D, \\quad P_r = P_t G_t G_r \\left(\\frac{\\lambda}{4\\pi R}\\right)^2 (1 - |\\Gamma|^2)\\,\\text{PLF}',
              examTip:
                'Doubling carrier frequency f (halving wavelength λ) at fixed isotropic antennas G_t = G_r = 1 increases free-space path loss by +6 dB (drops P_r by 4×)!',
            },
            {
              id: 'chk-emt-ant3',
              label: 'Two-element & N-element uniform linear arrays (broadside vs end-fire)',
              explanation:
                'For N identical isotropic elements spaced distance d with progressive phase shift α, total phase difference ψ = βd cosθ + α produces Array Factor |AF| = |sin(Nψ/2) / (N sin(ψ/2))|. Principal maximum hits at ψ = 0 (Broadside θ = 90° when α = 0; Ordinary End-fire θ = 0° when α = −βd; Hansen-Woodyard enhanced end-fire when α = −(βd + π/N)). Nulls occur at Nψ/2 = ±mπ (m ≠ 0, N, …).',
              formulaLatex: '\\psi = \\beta d\\cos\\theta + \\alpha, \\quad |\\text{AF}_2| = 2\\left|\\cos\\!\\left(\\frac{\\psi}{2}\\right)\\right|',
              examTip:
                'Keep element spacing d < λ (and d ≤ λ/2 for wide-scan phased arrays) to avoid unwanted secondary grating lobes at ψ = ±2π!',
            },
          ],
          resources: [
            { id: 'res-emt-ant1', title: 'Antennas & Radiation Arrays.pdf', kind: 'pdf', ref: 'PDF Library · EMT-04', pages: '16 pages' },
          ],
        },
      ],
    },
  ],
};
