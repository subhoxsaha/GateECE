import type { Subject } from '../types';

export const SUBJECT_NET: Subject = {
  id: 'sub-net',
  code: 'NET',
  title: 'Networks',
  examWeightPercent: 10,
  overview:
    'Networks accounts for roughly 10% of GATE ECE marks and rewards systematic topological and transform-domain discipline. Coverage builds from basic circuit variables, KCL/KVL, Delta-Wye, and Graph Theory through Dependent Sources, Network Theorems, Sinusoidal Steady-State & Resonance, Coupled Coils, First/Second-Order Transients, Laplace s-domain networks, and Two-Port Parameters.',
  chapters: [
    {
      id: 'ch-net-dc-graph',
      subjectId: 'sub-net',
      title: 'DC Fundamentals, Dependent Sources & Graph Theory',
      order: 1,
      topics: [
        {
          id: 'top-net-basics',
          subjectId: 'sub-net',
          chapterId: 'ch-net-dc-graph',
          title: 'Circuit Elements, KCL/KVL, Nodal/Mesh, Delta-Wye & Graph Theory',
          keyFormulaLatex: '\\sum_{\\text{node}} I = 0, \\quad \\sum_{\\text{loop}} V = 0, \\quad B_f Q_f^T = 0',
          keyFormulaCaption: 'Kirchhoff conservation laws and fundamental tie-set/cut-set orthogonality',
          summary:
            'Zero-to-hero circuit foundations: passive sign convention, Ohm/KCL/KVL, voltage/current division, Delta-Wye, nodal/mesh/supernodes, and graph theory matrices.',
          theoryOverview:
            'Circuit analysis begins with charge, current i = dq/dt, voltage v = dw/dq, and the passive sign convention (positive current entering the + terminal absorbs power p = v·i > 0). Ideal resistors obey v = iR linearly; ideal voltage sources fix node differences regardless of current, while ideal current sources fix branch flow regardless of voltage. Dependent sources (VCVS, VCCS, CCVS, CCCS) introduce coupled active feedback essential to transistor modeling.\n\nNodal analysis applies KCL at non-reference nodes (forming supernodes around floating voltage sources), while planar Mesh analysis applies KVL around window loops (forming supermeshes around shared current sources). Graph theory generalizes this algebra to arbitrary non-planar topologies via incidence, fundamental cut-set, and fundamental tie-set matrices.',
          keyTakeaways: [
            'Total power absorbed across a closed network always equals zero (Tellegen’s theorem): ∑ v_k i_k = 0.',
            'Symmetric Delta-to-Wye conversion divides resistance by 3 (R_Y = R_Δ / 3), whereas Wye-to-Delta multiplies by 3 (R_Δ = 3 R_Y).',
            'For a connected graph with N nodes and B branches: tree twigs = N − 1 (independent KCL cut-set equations) and co-tree links = B − N + 1 (independent KVL tie-set equations).',
          ],
          commonPitfalls: [
            'Applying mesh analysis directly to a non-planar bridge crossing without using nodal analysis or fundamental tie-sets.',
            'Forgetting to multiply controlling variable constraints (e.g., i_x = (v₁−v₂)/R) when assembling nodal matrices with dependent sources.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-net-b1',
              label: 'Passive sign convention, V/I division & source transformation',
              explanation:
                'Power absorbed p = v·i is positive when current enters the + voltage terminal and negative when leaving + (delivering power). Series resistors divide voltage proportional to R_k / ∑R_j; parallel resistors divide current proportional to G_k / ∑G_j. Practical voltage source (V_s in series with R_s) transforms equivalently into current source (I_s = V_s/R_s in parallel with R_s).',
              formulaLatex: 'V_k = V_s \\frac{R_k}{\\sum R_j}, \\quad I_k = I_s \\frac{G_k}{\\sum G_j}, \\quad I_s = \\frac{V_s}{R_s}',
              examTip:
                'Any resistor connected directly in parallel with an ideal voltage source—or directly in series with an ideal current source—can be deleted when computing external port quantities!',
            },
            {
              id: 'chk-net-b2',
              label: 'Delta-Wye (Π-T) transformations & balanced Wheatstone bridges',
              explanation:
                'Delta-to-Wye replaces a closed three-terminal triangle (R_a, R_b, R_c) with a star (R₁, R₂, R₃): each star arm equals the product of its two adjacent delta sides divided by (R_a + R_b + R_c). Whenever opposite bridge arm products match (R₁R₄ = R₂R₃), the bridge cross-branch carries zero current and can be opened or shorted.',
              formulaLatex: 'R_1 = \\frac{R_b R_c}{R_a + R_b + R_c}, \\quad R_a = \\frac{R_1 R_2 + R_2 R_3 + R_3 R_1}{R_1}',
              examTip:
                'Look for hidden balanced bridges or equipotential symmetry folds in ladder/cube resistor puzzles before grinding nodal equations.',
            },
            {
              id: 'chk-net-b3',
              label: 'Nodal/Mesh analysis with supernodes, supermeshes & dependent sources',
              explanation:
                'A floating voltage source between two non-reference nodes forms a supernode: combine both nodes into one KCL surface and write the voltage constraint v_A − v_B = V_src. Similarly, a current source shared by two meshes merges them into a supermesh KVL loop plus current constraint i₂ − i₁ = I_src.',
              formulaLatex: 'v_A - v_B = V_{\\text{dep}}(v_x, i_y), \\quad \\sum_{\\text{supernode}} I_{\\text{out}} = 0',
              examTip:
                'Always inspect KVL/KCL for VCVS, VCCS, CCVS, and CCCS gains and pay close attention to sign/polarity labels on controlling branches.',
            },
            {
              id: 'chk-net-b4',
              label: 'Graph theory: trees, co-trees, incidence, tie-set & cut-set matrices',
              explanation:
                'A tree connects all N nodes using (N − 1) twigs with zero closed loops; remaining (B − N + 1) branches form co-tree links. Reduced incidence matrix A has dimension (N−1)×B and rank (N−1), yielding A I_b = 0. Each twig defines one fundamental cut-set (KCL), and each link closes one fundamental tie-set loop (KVL), obeying B_f Q_fᵀ = 0.',
              formulaLatex: '\\text{Twigs} = N - 1, \\quad \\text{Links} = B - N + 1, \\quad \\text{Trees}(K_n) = n^{n-2}',
              examTip:
                'The number of spanning trees in ANY graph equals det(A Aᵀ), where A is the reduced incidence matrix.',
            },
          ],
          resources: [
            { id: 'res-net-b1', title: 'Circuit Analysis & Graph Theory.pdf', kind: 'pdf', ref: 'PDF Library · NET-00', pages: '18 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-net-theorems',
      subjectId: 'sub-net',
      title: 'Network Theorems & Maximum Power',
      order: 2,
      topics: [
        {
          id: 'top-net-thevenin',
          subjectId: 'sub-net',
          chapterId: 'ch-net-theorems',
          title: 'Superposition, Thevenin, Norton, Maximum Power & Reciprocity',
          keyFormulaLatex: 'P_{\\max} = \\frac{|V_{th}|^2}{8 R_{th}} \\quad (Z_L = Z_{th}^*)',
          keyFormulaCaption: 'Maximum AC power transfer theorem for complex conjugate load',
          summary:
            'Linearity & Superposition, Thevenin/Norton equivalents with dependent sources, Maximum Power Transfer (DC & AC), Reciprocity, Millman & Tellegen theorems.',
          theoryOverview:
            'Network theorems transform multi-loop circuits into compact single-port equivalents or isolate individual source contributions. Superposition sums voltages or currents caused by one independent source at a time while zeroing remaining independent voltage sources (short) and current sources (open)—leaving all dependent sources untouched.\n\nThevenin and Norton theorems collapse any linear one-port network into V_th in series with Z_th (or I_N in parallel with Z_th). When dependent sources exist without independent sources, a 1 V or 1 A test source at the port reveals Z_th = V_test / I_test. Maximum Power Transfer matches load impedance to Z_th* for arbitrary complex loads or R_L = |Z_th| for purely resistive loads.',
          keyTakeaways: [
            'Dependent sources are NEVER deactivated during Superposition or when finding R_th; only independent sources are set to zero.',
            'Maximum power to a purely resistive load R_L from complex source Z_th = R_th + jX_th occurs at R_L = |Z_th| = √(R_th² + X_th²), NOT R_L = R_th.',
            'Reciprocity applies ONLY to linear, passive, bilateral networks with a single independent source (networks containing dependent sources generally violate reciprocity).',
          ],
          commonPitfalls: [
            'Using Superposition directly to sum power: power is quadratic (I²R), so you must sum branch currents or node voltages first, then compute total power.',
            'Setting V_th = 0 without testing R_th properly when circuits contain dependent sources—active feedback can yield negative R_th.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-net-1',
              label: 'Superposition, linearity & homogeneity scaling',
              explanation:
                'In any linear network, response y = ∑ α_k u_k depends linearly on independent source strengths u_k. Doubling all independent sources doubles all node voltages and branch currents (and quadruples power!). If a circuit includes a DC offset alongside AC excitations, decompose responses per frequency before computing RMS.',
              formulaLatex: 'I_{\\text{rms}} = \\sqrt{I_{dc}^2 + \\sum_k I_{k,\\text{rms}}^2}, \\quad P = I_{\\text{rms}}^2 R',
              examTip:
                'When a question shifts an independent source by +ΔV or swaps source positions, apply homogeneity + superposition directly without re-solving the full mesh.',
            },
            {
              id: 'chk-net-2',
              label: 'Thevenin & Norton equivalent via test-source method',
              explanation:
                'Determine V_th = V_oc across open port terminals (or I_N = I_sc with terminals shorted). To find R_th when dependent sources exist, deactivate all independent sources, apply a 1 V or 1 A test source at the port, and solve R_th = V_test / I_test. Alternatively, find both V_oc and I_sc to get R_th = V_oc / I_sc (valid unless both are zero).',
              formulaLatex: 'R_{th} = \\frac{V_{\\text{test}}}{I_{\\text{test}}}\\Big|_{\\text{indep}=0} = \\frac{V_{oc}}{I_{sc}}',
              examTip:
                'Watch for negative R_th values! Circuits with dependent sources can legitimately yield negative Thevenin resistance.',
            },
            {
              id: 'chk-net-3',
              label: 'Maximum power transfer (DC and AC conjugate match)',
              explanation:
                'When both R_L and X_L vary independently, maximum average power transfers when Z_L = Z_th* = R_th − jX_th, giving P_max = |V_th,rms|² / (4 R_th) (= |V_th,peak|² / (8 R_th)) at 50% efficiency. If only R_L varies (fixed X_L), optimal R_L = √(R_th² + (X_th + X_L)²). If R_L is fixed and a source resistor varies, maximize power via ∂P/∂R_s = 0 rather than setting R_s = R_L.',
              formulaLatex: 'Z_L = Z_{th}^* \\implies P_{\\max} = \\frac{|V_{th,\\text{rms}}|^2}{4 R_{th}} = \\frac{|V_{th,\\text{peak}}|^2}{8 R_{th}}',
              examTip:
                'Check whether source voltage V_s is given as RMS or peak (V_m sin ωt) before using the 4R_th vs 8R_th denominator!',
            },
            {
              id: 'chk-net-4',
              label: 'Reciprocity, Millman, Substitution & Tellegen theorems',
              explanation:
                'Reciprocity states that moving an ideal V-source from branch A to B reproduces the exact branch current ratio I_B/V_A = I_A/V_B (dual holds for I-source and open voltage) in linear bilateral passive networks. Millman’s theorem collapses parallel voltage-source branches directly into V_eq = (∑ V_k Y_k) / (∑ Y_k). Tellegen’s theorem states ∑ v_k i_k = 0 for any branch assignment satisfying KCL and KVL.',
              formulaLatex: 'V_{\\text{Millman}} = \\frac{\\sum_{k} V_k Y_k}{\\sum_{k} Y_k}, \\quad \\sum_{b=1}^{B} v_b(t_1) i_b(t_2) = 0',
              examTip:
                'Two topologically identical circuits having different element values STILL satisfy Tellegen’s cross-power law ∑ v_k^{(1)} i_k^{(2)} = 0!',
            },
          ],
          resources: [
            { id: 'res-net-1', title: 'Network Theorems Workbook.pdf', kind: 'pdf', ref: 'PDF Library · NET-01', pages: '22 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-net-ac',
      subjectId: 'sub-net',
      title: 'Sinusoidal Steady-State, Resonance & Coupled Coils',
      order: 3,
      topics: [
        {
          id: 'top-net-phasors',
          subjectId: 'sub-net',
          chapterId: 'ch-net-ac',
          title: 'AC Phasors, Power Factor, Resonance & Magnetically Coupled Coils',
          keyFormulaLatex: 'S = V_{\\text{rms}} I_{\\text{rms}}^* = P + jQ, \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}',
          keyFormulaCaption: 'Complex apparent power and RLC resonance frequency',
          summary:
            'RMS/average calculations, phasor impedance Z = R + jX, real/reactive/apparent power, power factor correction, series/parallel resonance, Q-factor, and dot convention.',
          theoryOverview:
            'Sinusoidal steady-state analysis maps linear differential operators d/dt → jω, converting RL/RC/RLC differential equations into complex algebraic Ohm’s law V = I·Z. Inductor impedance Z_L = jωL draws lagging current (+90° voltage lead), while capacitor impedance Z_C = 1/(jωC) draws leading current. Complex power S = P + jQ splits into dissipated average Watts P = |V_rms||I_rms|cosθ and oscillating reactive VARs Q = |V_rms||I_rms|sinθ.\n\nResonance occurs when inductive and capacitive reactances cancel so input impedance becomes purely real (unity power factor). High-Q selective filters narrow half-power bandwidth BW = ω₀ / Q while magnifying internal reactive voltages or currents by Q. Magnetically coupled coils link fluxes via mutual inductance M = k√(L₁L₂), obeying dot-convention voltage polarity.',
          keyTakeaways: [
            'For any periodic waveform f(t) composed of orthogonal harmonics or DC + sinusoids, RMS² = V_dc² + V_1,rms² + V_2,rms² + …',
            'Series RLC has minimum impedance R at resonance ω₀ = 1/√(LC) and Q = (1/R)√(L/C); ideal parallel RLC has maximum impedance R_p and Q = R_p√(C/L).',
            'For high-Q circuits (Q ≥ 10), half-power frequencies are ω₁,₂ ≈ ω₀ ∓ BW/2; for ANY Q, geometric mean ω₀ = √(ω₁ω₂) holds exactly in standard series/parallel RLC.',
          ],
          commonPitfalls: [
            'Missing the dot-convention sign when coupled coils are wired in series or parallel: series-aiding gives L_eq = L₁ + L₂ + 2M, whereas series-opposing gives L₁ + L₂ − 2M.',
            'Adding peak or average powers without converting to RMS voltages/currents first.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-net-ac1',
              label: 'RMS/average waveforms & steady-state phasor impedances',
              explanation:
                'Mean (DC) value integrates over one period T: V_avg = (1/T)∫ v(t)dt; RMS computes √[(1/T)∫ v²(t)dt]. For half-wave rectified sine V_m/π avg & V_m/2 RMS; full-wave 2V_m/π avg & V_m/√2 RMS; triangular/sawtooth V_p/√3 RMS. Phasor domain replaces R, L, C with R, jωL, and −j/(ωC).',
              formulaLatex: 'V_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T v^2(t)\\,dt}, \\quad \\omega L\\text{ (inductor)},\\; \\frac{-1}{\\omega C}\\text{ (capacitor)}',
              examTip:
                'If the same circuit contains sources at TWO different frequencies (e.g., DC + cos(2t) + sin(5t)), you MUST use Superposition—never combine phasors at different frequencies!',
            },
            {
              id: 'chk-net-ac2',
              label: 'Active, reactive, apparent power & power factor improvement',
              explanation:
                'Power factor pf = cos(θ_v − θ_i) = P/|S| is lagging for inductive loads (Q > 0) and leading for capacitive loads (Q < 0). Correcting lagging power factor from pf₁ to pf₂ attaches a parallel capacitor bank drawing Q_C = P(tan θ₁ − tan θ₂), reducing line current without altering real load power P.',
              formulaLatex: 'P = |S|\\cos\\theta, \\quad Q = |S|\\sin\\theta, \\quad C = \\frac{P(\\tan\\theta_1 - \\tan\\theta_2)}{\\omega V_{\\text{rms}}^2}',
              examTip:
                'Ideal lossless inductors and capacitors consume zero average real power (P = 0); all Watts dissipated in any linear AC circuit come solely from resistors!',
            },
            {
              id: 'chk-net-ac3',
              label: 'Series & parallel resonance, Q-factor, selectivity & bandwidth',
              explanation:
                'Quality factor measures 2π × (Peak energy stored) / (Energy dissipated per cycle) = ω₀ L/R (series) or ω₀ R C (parallel). Note that in a practical parallel tank circuit (L with series winding resistance R_L in parallel with C), resonance (Im(Y) = 0) shifts slightly to ω_r = √(1/(LC) − (R_L/L)²).',
              formulaLatex: '\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad BW = \\frac{\\omega_0}{Q} = \\frac{R}{L}\\text{ (series)}, \\quad \\omega_1\\omega_2 = \\omega_0^2',
              examTip:
                'At series resonance, capacitor voltage magnitude equals Q·V_s, which can far exceed the supply voltage V_s!',
            },
            {
              id: 'chk-net-ac4',
              label: 'Mutual inductance, dot convention, T-equivalent & ideal transformer',
              explanation:
                'Coupling coefficient k = M / √(L₁L₂) ∈ [0, 1]. If both currents enter (or both leave) dotted terminals, mutual induced voltage adds (+M di/dt); if one enters a dot and the other leaves a dot, mutual term subtracts (−M di/dt). Equivalent conductive T-network replaces coupled coils having common node with L_a = L₁ ∓ M, L_b = L₂ ∓ M, and shunt branch ±M. Ideal transformers reflect load impedance by Z_in = (N₁/N₂)² Z_L.',
              formulaLatex: 'L_{\\text{series}} = L_1 + L_2 \\pm 2M, \\quad L_{\\text{parallel}} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 \\mp 2M}',
              examTip:
                'Remember total stored magnetic energy W = ½ L₁ i₁² + ½ L₂ i₂² ± M i₁ i₂ must remain non-negative, bounding |M| ≤ √(L₁L₂).',
            },
          ],
          resources: [
            { id: 'res-net-ac1', title: 'AC Phasors & Resonance.pdf', kind: 'pdf', ref: 'PDF Library · NET-01B', pages: '16 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-net-transients',
      subjectId: 'sub-net',
      title: 'Transients & Laplace s-Domain Networks',
      order: 4,
      topics: [
        {
          id: 'top-net-rlc',
          subjectId: 'sub-net',
          chapterId: 'ch-net-transients',
          title: 'First/Second-Order Transients & Laplace s-Domain Circuits',
          keyFormulaLatex: 'x(t) = x(\\infty) + [x(0^+) - x(\\infty)] e^{-t/\\tau}',
          keyFormulaCaption: 'General first-order natural + forced transient response',
          summary:
            'Initial/final conditions at t = 0⁺, time constants, second-order RLC overdamped/critically damped/underdamped regimes, and s-domain initial-condition models.',
          theoryOverview:
            'Transient analysis determines how energy-storage elements transition between steady states following a switch event. Because finite power forbids instantaneous finite-energy discontinuities (absent impulse switching), capacitor voltage v_C(0⁺) = v_C(0⁻) and inductor current i_L(0⁺) = i_L(0⁻) lock the circuit state at t = 0⁺.\n\nFirst-order RC and RL circuits decay exponentially toward their new DC steady state with single time constant τ = R_th C or L/R_th. Second-order RLC circuits solve characteristic roots s² + 2αs + ω₀² = 0, producing overdamped, critically damped, or underdamped ringing. Transform-domain Laplace analysis converts any multi-loop transient with nonzero initial conditions into pure s-domain nodal/mesh algebra.',
          keyTakeaways: [
            'In DC steady state (t = 0⁻ or t → ∞), ideal capacitors act as open circuits and ideal inductors act as short circuits.',
            'If two capacitors switch directly in parallel (violating KVL), total charge Q = C₁V₁ + C₂V₂ is conserved while total electrostatic energy decreases.',
            'In the s-domain, capacitor C with initial v_C(0⁻) becomes impedance 1/(sC) in series with v_C(0⁻)/s (or parallel current C v_C(0⁻)); inductor L becomes sL in series with aiding voltage L i_L(0⁻) opposing current rise.',
          ],
          commonPitfalls: [
            'Assuming v_R(0⁺) = v_R(0⁻) or i_C(0⁺) = i_C(0⁻): resistor voltages and capacitor currents CAN jump instantaneously at t = 0⁺!',
            'Computing time constant τ using R_th BEFORE the switch moves instead of the t > 0 topology!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-net-tr1',
              label: 'Inductor current & capacitor voltage continuity at t=0+',
              explanation:
                'Evaluate the steady-state circuit at t = 0⁻ to extract v_C(0⁻) and i_L(0⁻). Redraw the t = 0⁺ network replacing every capacitor with an ideal voltage source v_C(0⁻) and every inductor with an ideal current source i_L(0⁻) to compute any initial branch current, voltage, or derivative di_L/dt(0⁺) and dv_C/dt(0⁺).',
              formulaLatex: 'v_C(0^+) = v_C(0^-), \\quad i_L(0^+) = i_L(0^-), \\quad \\frac{dv_C}{dt}(0^+) = \\frac{i_C(0^+)}{C}',
              examTip:
                'Watch for circuits where an inductor current cannot remain continuous because a switch opens a loop—an impulse voltage L·Δi·δ(t) appears across the switch/inductor.',
            },
            {
              id: 'chk-net-tr2',
              label: 'Time constant tau & second-order RLC damping regimes',
              explanation:
                'For first-order circuits with DC excitation, x(t) = x(∞) + [x(0⁺) − x(∞)]e^{-t/τ}, where τ = R_th C or L/R_th is computed for the t > 0 topology with independent sources zeroed. Second-order RLC characteristic roots follow s² + 2αs + ω₀² = 0 with α = R/(2L) (series) or 1/(2RC) (parallel); α > ω₀ is overdamped, α = ω₀ critically damped, and α < ω₀ underdamped.',
              formulaLatex: '\\tau_{RC} = R_{\\text{th}}C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}}, \\quad \\alpha_{\\text{series}} = \\frac{R}{2L}, \\; \\alpha_{\\text{parallel}} = \\frac{1}{2RC}',
              examTip:
                'In source-free second-order circuits, natural frequency ω_n = 1/√(LC) sets speed while damping ratio ζ = α / ω_n classifies oscillation.',
            },
            {
              id: 'chk-net-tr3',
              label: 'Laplace s-domain transformed circuits & transfer functions',
              explanation:
                'Laplace domain transforms every storage element into an impedance (sL, 1/sC) plus initial-condition source, allowing simultaneous handling of pulse/ramp/sinusoidal excitations and initial energy. Network transfer function H(s) = Y(s)/X(s) (with zero initial conditions) determines poles (natural modes) and sinusoidal frequency response H(jω).',
              formulaLatex: 'I_L(s) = \\frac{V_L(s)}{sL} + \\frac{i_L(0^-)}{s}, \\quad V_C(s) = \\frac{I_C(s)}{sC} + \\frac{v_C(0^-)}{s}',
              examTip:
                'Check polarity carefully when placing initial-condition voltage sources in series: v_C(0⁻)/s opposes capacitor charging current; L i_L(0⁻) pushes current in the direction of i_L(0⁻).',
            },
          ],
          resources: [
            { id: 'res-net-2', title: 'Transients & Laplace Circuits.pdf', kind: 'pdf', ref: 'PDF Library · NET-02', pages: '16 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-net-twoport',
      subjectId: 'sub-net',
      title: 'Two-Port Networks',
      order: 5,
      topics: [
        {
          id: 'top-net-twoport',
          subjectId: 'sub-net',
          chapterId: 'ch-net-twoport',
          title: 'Z, Y, h, g, ABCD Parameters, Interconnections & Equivalents',
          keyFormulaLatex: '\\begin{bmatrix} V_1 \\\\ I_1 \\end{bmatrix} = \\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} \\begin{bmatrix} V_2 \\\\ -I_2 \\end{bmatrix}',
          keyFormulaCaption: 'ABCD transmission parameters for cascaded two-port blocks',
          summary:
            'Open-circuit Z, short-circuit Y, hybrid h/g, transmission ABCD parameters, reciprocity/symmetry conditions, series/parallel/cascade rules, and T/π/Lattice models.',
          theoryOverview:
            'Two-port theory abstracts complex multi-element networks into 2×2 matrix relationships between input (V₁, I₁) and output (V₂, I₂) port variables. Six parameter sets exist—Z (impedance), Y (admittance), h (hybrid, standard for BJTs), g (inverse hybrid), T (ABCD forward transmission), and inverse T—chosen according to whether independent sources or interconnections favor currents, voltages, or cascading.\n\nCascading transmission lines, filters, or amplifiers multiplies ABCD matrices left-to-right directly, whereas series-series interconnections add Z matrices and parallel-parallel add Y matrices (subject to port isolation verified via Brune’s test). Any reciprocal two-port admits a simple three-element T or π equivalent.',
          keyTakeaways: [
            'Reciprocity condition across parameter sets: Z₁₂ = Z₂₁, Y₁₂ = Y₂₁, h₁₂ = −h₂₁, g₁₂ = −g₂₁, and AD − BC = 1.',
            'Symmetry condition (looking into port 1 mirrors port 2): Z₁₁ = Z₂₂, Y₁₁ = Y₂₂, Δh = h₁₁h₂₂ − h₁₂h₂₁ = 1, Δg = 1, and A = D.',
            'Note the current sign convention in ABCD matrices: output current leaves port 2 (−I₂), so a simple series impedance Z has A=1, B=Z, C=0, D=1; shunt admittance Y has A=1, B=0, C=Y, D=1.',
          ],
          commonPitfalls: [
            'Forgetting the minus sign in h₁₂ = −h₂₁ for reciprocal networks!',
            'Adding Z or Y matrices of interconnected sub-networks that violate port condition (check Brune’s test when common reference ground is broken).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-net-tp1',
              label: 'Z (open-circuit), Y (short-circuit) & hybrid h/g parameters',
              explanation:
                'Compute Z parameters by leaving the opposite port open (I₁=0 or I₂=0); compute Y parameters by shorting the opposite port (V₁=0 or V₂=0), with [Y] = [Z]⁻¹ whenever invertible. Hybrid h parameters govern V₁ = h₁₁I₁ + h₁₂V₂ and I₂ = h₂₁I₁ + h₂₂V₂, ideal for transistor gain and input/output impedance modeling.',
              formulaLatex: '[Y] = [Z]^{-1}, \\quad [h] = \\begin{bmatrix} 1/Y_{11} & -Y_{12}/Y_{11} \\\\ Y_{21}/Y_{11} & \\Delta Y/Y_{11} \\end{bmatrix}',
              examTip:
                'Notice an ideal transformer does NOT possess finite Z or Y parameters (determinant/entries blow up), yet it has crystal-clear h and ABCD parameters!',
            },
            {
              id: 'chk-net-tp2',
              label: 'ABCD transmission parameters & cascaded stages',
              explanation:
                'ABCD parameters link input (V₁, I₁) to output (V₂, −I₂). A = V₁/V₂ (I₂=0, reverse open-circuit voltage gain reciprocal), B = −V₁/I₂ (V₂=0, transfer impedance), C = I₁/V₂ (I₂=0, transfer admittance), D = −I₁/I₂ (V₂=0, reverse current ratio). Cascading N₁ followed by N₂ gives [T_total] = [T₁][T₂].',
              formulaLatex: '[T_{\\text{series Z}}] = \\begin{bmatrix} 1 & Z \\\\ 0 & 1 \\end{bmatrix}, \\quad [T_{\\text{shunt Y}}] = \\begin{bmatrix} 1 & 0 \\\\ Y & 1 \\end{bmatrix}',
              examTip:
                'Any ladder network breaks instantly into alternating series-Z and shunt-Y 2×2 ABCD matrix multiplications!',
            },
            {
              id: 'chk-net-tp3',
              label: 'Interconnections, Brune test, T/π/Lattice equivalents & image impedance',
              explanation:
                'Series-series adds [Z]; parallel-parallel adds [Y]; series-parallel adds [h]; parallel-series adds [g]. A reciprocal T-network (Z_a, Z_b, shunt Z_c) has Z₁₁ = Z_a+Z_c, Z₂₂ = Z_b+Z_c, Z₁₂ = Z_c. A symmetric Lattice network with series arm Z_a and diagonal arm Z_b has Z₁₁ = Z₂₂ = ½(Z_b + Z_a) and Z₁₂ = ½(Z_b − Z_a).',
              formulaLatex: 'Z_a = Z_{11} - Z_{12}, \\; Z_b = Z_{22} - Z_{12}, \\; Z_c = Z_{12}\\text{ (T-equiv.)}',
              examTip:
                'To reconstruct a Lattice network from symmetric Z parameters instantly: series arm Z_s = Z₁₁ − Z₁₂ and cross arm Z_x = Z₁₁ + Z₁₂.',
            },
          ],
          resources: [
            { id: 'res-net-tp1', title: 'Two-Port Parameter Matrix Sheet.pdf', kind: 'pdf', ref: 'PDF Library · NET-03', pages: '10 pages' },
          ],
        },
      ],
    },
  ],
};
