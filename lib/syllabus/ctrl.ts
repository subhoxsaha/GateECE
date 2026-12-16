import type { Subject } from '../types';

export const SUBJECT_CTRL: Subject = {
  id: 'sub-ctrl',
  code: 'CTRL',
  title: 'Control Systems',
  examWeightPercent: 9,
  overview:
    'Control Systems contributes ~9% of GATE ECE and builds from basic feedback loop architecture, physical F-V/F-I analogies, Block Diagrams & Signal Flow Graphs (Mason Gain Formula), through Time-Domain First/Second-Order Response, Error Constants & PID Tuning, Routh-Hurwitz & Root Locus Stability, Bode/Nyquist Frequency Design & Compensators, up to State-Space Realizations & Controllability/Observability.',
  chapters: [
    {
      id: 'ch-ctrl-modeling',
      subjectId: 'sub-ctrl',
      title: 'System Modeling, Block Diagrams & Signal Flow Graphs',
      order: 1,
      topics: [
        {
          id: 'top-ctrl-modeling',
          subjectId: 'sub-ctrl',
          chapterId: 'ch-ctrl-modeling',
          title: 'Open/Closed Loop, Physical Analogies, Block Algebra & Mason Gain',
          keyFormulaLatex: 'T = \\frac{1}{\\Delta}\\sum_{k} P_k \\Delta_k, \\quad S_G^T = \\frac{\\partial T/T}{\\partial G/G} = \\frac{1}{1 + GH}',
          keyFormulaCaption: 'Mason Gain Formula and closed-loop parameter sensitivity',
          summary:
            'Zero-to-hero control fundamentals: open vs closed loop feedback sensitivity, disturbance rejection, mechanical-electrical F-V/F-I analogies, block diagram reduction, and Mason SFG.',
          theoryOverview:
            'Control engineering shapes dynamic system output c(t) relative to reference input r(t). Open-loop configurations act blindly on calibration without sensing disturbances or plant drift, whereas negative feedback closes the loop around plant G(s) via sensor H(s), yielding closed-loop transfer function T(s) = G(s)/[1 + G(s)H(s)]. Making loop gain |G(s)H(s)| ≫ 1 slashes forward-path parameter sensitivity S_G^T = 1/(1 + GH) and attenuates load disturbances, while leaving sensitivity to sensor H(s) near −1.\n\nPhysical mechanical translational/rotational systems convert directly into RLC electrical analogies (Force-Voltage ↔ series R-L-C mesh; Force-Current ↔ parallel G-C-L nodal). Complex multi-loop interconnections reduce systematically via block-diagram move rules or single-pass Mason’s Gain Formula on Signal Flow Graphs (SFGs).',
          keyTakeaways: [
            'Sensitivity of closed-loop T(s) to forward path G(s) is S_G^T = 1/(1 + GH) (reduced by feedback!), whereas sensitivity to feedback sensor H(s) is −GH/(1 + GH) ≈ −1 (sensor accuracy is critical!).',
            'In Mason’s Gain Formula T = (∑ P_k Δ_k)/Δ: Δ = 1 − ∑(individual loops) + ∑(products of 2 non-touching loops) − ∑(products of 3 non-touching loops) + …',
            'Force-Voltage analogy maps Mass M → Inductance L, Damper B → Resistance R, Spring K → 1/C; Force-Current maps M → C, B → 1/R, K → 1/L.',
          ],
          commonPitfalls: [
            'Forgetting a self-loop when listing individual loops in Mason’s Gain Δ—every single directed closed cycle starting and returning to a node counts as a loop!',
            'Treating nodes that share ONLY a branch without touching a forward path as non-touching: two loops touch if they share ANY single node!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ct-m1',
              label: 'Feedback sensitivity, disturbance rejection & DC/AC servo motors',
              explanation:
                'Negative feedback widens plant bandwidth by (1 + GH), accelerates time constants, and suppresses disturbances entering after high-gain stages by factor 1/G₁. In armature-controlled DC motors, torque τ = K_t i_a and back-EMF e_b = K_b ω produce a 2nd-order electromechanical transfer function Θ(s)/V_a(s) containing an integrator 1/s.',
              formulaLatex: 'S_G^T = \\frac{1}{1 + G(s)H(s)}, \\quad S_H^T = -\\frac{G(s)H(s)}{1 + G(s)H(s)}',
              examTip:
                'Notice an open-loop unstable plant G(s) can be stabilized via feedback ONLY if poles move into LHP—feedback does NOT inherently guarantee stability!',
            },
            {
              id: 'chk-ct-m2',
              label: 'Block diagram reduction rules & summing-point shifts',
              explanation:
                'Moving a summing point AFTER block G multiplies the incoming auxiliary branch by G; moving a take-off point AFTER block G divides the tapped branch by G. Always collapse internal feedback loops G/(1 ± GH) and parallel branches G₁ ± G₂ before breaking outer feedback loops. Never swap two adjacent summing and take-off points directly without accounting for the block between them!',
              formulaLatex: 'T_{\\text{fb}} = \\frac{G(s)}{1 \\pm G(s)H(s)} \\; (-\\text{ for pos fb},\\; +\\text{ for neg fb})',
              examTip:
                'Converting a messy block diagram into an equivalent Signal Flow Graph takes ~15 seconds and prevents every summing/takeoff shift algebra mistake!',
            },
            {
              id: 'chk-ct-m3',
              label: 'Signal Flow Graph (SFG) & Mason Gain Formula mastery',
              explanation:
                'In an SFG, nodes hold signals and directed branches hold transmittances; incoming signals sum at a node while all outgoing branches transmit the node value. Identify every forward path P_k (touching no node twice), list all loops L_i, group pairwise/triple non-touching loops sharing zero common nodes, and compute cofactor Δ_k by deleting loops touching path P_k from Δ.',
              formulaLatex: '\\Delta = 1 - \\sum L_i + \\sum L_i L_j - \\sum L_i L_j L_k + \\cdots',
              examTip:
                'Verify forward paths carefully in bidirectional graphs (notice backward arcs are NOT part of forward paths from R(s) to C(s) unless they progress toward output without repeating nodes).',
            },
          ],
          resources: [
            { id: 'res-ct-m1', title: 'Modeling & Signal Flow Graphs.pdf', kind: 'pdf', ref: 'PDF Library · CTRL-00', pages: '14 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ctrl-time',
      subjectId: 'sub-ctrl',
      title: 'Time-Domain Response, Steady-State Error & PID',
      order: 2,
      topics: [
        {
          id: 'top-ctrl-time',
          subjectId: 'sub-ctrl',
          chapterId: 'ch-ctrl-time',
          title: 'First/Second-Order Transients, Error Constants & P/PI/PD/PID Controllers',
          keyFormulaLatex: 'M_p = e^{-\\frac{\\pi \\zeta}{\\sqrt{1-\\zeta^2}}}, \\quad t_s(2\\%) \\approx \\frac{4}{\\zeta \\omega_n}, \\quad e_{ss,\\text{ramp}} = \\frac{1}{K_v}',
          keyFormulaCaption: 'Standard underdamped overshoot, settling time & velocity error',
          summary:
            '1st-order step/ramp response, 2nd-order damping ζ and ω_n metrics (t_r, t_p, M_p, t_s), Type-0/1/2 error constants Kp/Kv/Ka, dynamic error coefficients, and P/PI/PD/PID.',
          theoryOverview:
            'Time-domain analysis directly inspects how fast and smoothly a closed-loop system tracks step, ramp, and parabolic commands. Standard second-order transfer function ω_n² / (s² + 2ζω_n s + ω_n²) splits into undamped (ζ = 0), underdamped (0 < ζ < 1, complex conjugate poles −ζω_n ± jω_d), critically damped (ζ = 1), and overdamped (ζ > 1) responses.\n\nSteady-state tracking accuracy improves with System Type N (count of open-loop poles at s = 0 in unity-feedback G(s)): Type 0 has finite step error, Type 1 tracks steps with zero error and ramps with finite error 1/K_v, and Type 2 tracks ramps with zero error. Adding integral action (PI) raises Type by 1 (zero steady-state error) at the cost of reduced stability margin, while derivative action (PD) anticipates slope to boost damping ζ and speed up transients.',
          keyTakeaways: [
            'Percent overshoot %M_p = 100·exp(−πζ/√(1−ζ²)) depends EXCLUSIVELY on damping ratio ζ (at ζ = 0.5, M_p ≈ 16.3%; at ζ = 0.707, M_p ≈ 4.32%).',
            'Peak time t_p = π / ω_d = π / [ω_n√(1−ζ²)]; settling time t_s(2%) ≈ 4/(ζω_n) (or 3/(ζω_n) for 5% band) is governed solely by real-part pole distance σ = ζω_n!',
            'Non-unity feedback H(s) ≠ 1 requires reducing G_eq(s) = G(s) / [1 + G(s)(H(s) − 1)] or computing E(s) = R(s) − C(s) directly before reading Type or K_p/K_v/K_a!',
          ],
          commonPitfalls: [
            'Applying standard second-order formulas blindly when the numerator contains a finite zero (s + z) or extra third pole—nearby zeros noticeably increase overshoot M_p!',
            'Computing e_ss = 1/(1 + K_p) using open-loop G(s)H(s) when H(s) ≠ 1: actual error r(t) − c(t) differs from actuating error r(t) − H·c(t)!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ct-tm1',
              label: 'First/second-order step response: t_r, t_p, %M_p & t_s metrics',
              explanation:
                'For 1st-order 1/(τs + 1), step response 1 − e^{-t/τ} reaches 63.2% at t = τ and 98% at 4τ; unit ramp response lags steadily behind input by τ. For underdamped 2nd-order, complex poles at −σ ± jω_d sit at distance ω_n from origin at angle θ = cos⁻¹ζ from the negative real axis; rise time (0→100%) equals (π − θ)/ω_d and delay time t_d ≈ (1 + 0.7ζ)/ω_n.',
              formulaLatex: '\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}, \\quad t_p = \\frac{\\pi}{\\omega_d}, \\quad t_r = \\frac{\\pi - \\cos^{-1}\\zeta}{\\omega_d}',
              examTip:
                'If pole location in the s-plane moves vertically along a fixed vertical line Re(s) = −σ, settling time 4/σ remains UNCHANGED while ω_d (oscillation speed) changes!',
            },
            {
              id: 'chk-ct-tm2',
              label: 'System Type 0/1/2, static Kp/Kv/Ka & dynamic error series',
              explanation:
                'For unity-feedback G(s) with N poles at origin: K_p = lim_{s→0} G(s), K_v = lim_{s→0} sG(s), K_a = lim_{s→0} s²G(s), yielding step error A/(1+K_p), ramp error A/K_v, and parabolic error A/K_a. Notice System Type (open-loop poles at s=0) controls steady-state error, whereas Order (highest s power in closed-loop denominator) controls transient speed.',
              formulaLatex: 'K_p = \\lim_{s\\to 0}G(s), \\quad K_v = \\lim_{s\\to 0}sG(s), \\quad K_a = \\lim_{s\\to 0}s^2G(s)',
              examTip:
                'For composite polynomial inputs r(t) = A + Bt + ½Ct², compute e_ss cleanly via superposition of step, ramp, and parabolic steady-state errors!',
            },
            {
              id: 'chk-ct-tm3',
              label: 'P, PI, PD, PID controllers & tachometer rate feedback',
              explanation:
                'Proportional gain K_p speeds up response and cuts Type-0 steady-state error at the expense of higher overshoot. PI controller K_p + K_i/s inserts a pole at s = 0 (raising System Type by 1 to eliminate step error) and a stabilizing LHP zero. PD controller K_p + K_d s adds an LHP zero, boosting ζ without changing natural frequency ω_n! Output tachometer feedback increases damping (2ζω_n term) cleanly without introducing forward-path zero overshoot.',
              formulaLatex: 'G_{PID}(s) = K_p + \\frac{K_i}{s} + K_d s, \\quad \\zeta_{\\text{PD}} = \\zeta_0 + \\frac{1}{2}\\omega_n K_d',
              examTip:
                'Velocity/tachometer feedback increases effective damping ζ while KEEPING ω_n constant (unlike forward K_p gain which lowers ζ as ω_n rises)!',
            },
          ],
          resources: [
            { id: 'res-ct-tm1', title: 'Time Response & PID Design.pdf', kind: 'pdf', ref: 'PDF Library · CTRL-00B', pages: '16 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ctrl-routh-rl',
      subjectId: 'sub-ctrl',
      title: 'Routh-Hurwitz & Root Locus Stability',
      order: 3,
      topics: [
        {
          id: 'top-ctrl-routh-rl',
          subjectId: 'sub-ctrl',
          chapterId: 'ch-ctrl-routh-rl',
          title: 'Routh Array Special Cases & Complete Root Locus Rules',
          keyFormulaLatex: '\\sigma_a = \\frac{\\sum p_i - \\sum z_j}{P - Z}, \\quad \\theta_k = \\frac{(2k+1)180^\\circ}{P - Z}',
          keyFormulaCaption: 'Root locus asymptote centroid and escape angles (K > 0)',
          summary:
            'Routh-Hurwitz necessary/sufficient stability, column-1 zero (ε & reciprocal polynomial), all-zero auxiliary polynomial jω roots, relative shift s = z − σ₀, and all 8 Root Locus construction rules.',
          theoryOverview:
            'Determining closed-loop pole locations without solving high-degree polynomials rests on two foundational methods. Routh-Hurwitz constructs a deterministic algebraic table from characteristic polynomial 1 + G(s)H(s) = 0 whose first-column sign changes count exact Right-Half Plane (RHP) poles—even flagging symmetric imaginary-axis oscillations via an all-zero row auxiliary polynomial A(s).\n\nRoot Locus visualizes how every closed-loop pole migrates continuously from open-loop poles (K = 0) to open-loop zeros or infinity (K → ∞) while obeying the angle condition ∠G(s)H(s) = ±(2k+1)180° and magnitude condition K = −1/[G(s)H(s)].',
          keyTakeaways: [
            'Necessary (not sufficient for n ≥ 3) condition for Routh stability: ALL polynomial coefficients must exist (nonzero) and share the same sign!',
            'An all-zero row in the Routh array ALWAYS signals roots symmetric about the origin (conjugate jω pairs, ±σ real pairs, or quadruple symmetry); differentiate auxiliary polynomial A(s) from the row above to continue.',
            'Real-axis point s₀ belongs to the K > 0 Root Locus iff the total number of finite real poles PLUS finite real zeros strictly to its RIGHT is ODD.',
          ],
          commonPitfalls: [
            'Declaring a system stable simply because a Routh row became all-zero—if A(s) produces repeated jω roots or symmetric ±σ real roots, the system is marginally stable or UNSTABLE!',
            'Keeping breakaway candidate roots of dK/ds = 0 that yield NEGATIVE K—verify real-axis segment validity before accepting any breakaway/break-in point!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ct-rl1',
              label: 'Routh-Hurwitz table, ε-method, reciprocal polynomial & all-zero row',
              explanation:
                'Count sign reversals down column 1 to get exact count of RHP poles. If a single zero appears in column 1 above nonzero elements, replace 0 with ε → 0⁺ (or reverse polynomial coefficients s → 1/s so roots retain same RHP/LHP half-plane!). If an entire row vanishes, roots of auxiliary even polynomial A(s) give the sustained oscillation frequencies ±jω_osc where K hits stability limit.',
              formulaLatex: 's^n + a_1 s^{n-1} + \\dots + a_n = 0, \\quad \\frac{dA(s)}{ds}\\text{ replaces all-zero row}',
              examTip:
                'To verify relative stability (all poles strictly left of Re(s) = −σ₀), substitute s = z − σ₀ and run Routh-Hurwitz on the shifted polynomial in z!',
            },
            {
              id: 'chk-ct-rl2',
              label: 'Root locus symmetry, real-axis segments, asymptotes & breakaway',
              explanation:
                'For K > 0: (1) P branches start at poles (K=0), Z end at finite zeros and (P−Z) head to infinity; (2) real-axis belongs to locus where right-side finite pole+zero count is odd; (3) asymptotes angle at (2k+1)180°/(P−Z) radiating from centroid σ_a = (∑p_i − ∑z_j)/(P−Z); (4) breakaway/break-in points solve ∑ 1/(s−p_i) = ∑ 1/(s−z_j) along valid segments.',
              formulaLatex: '\\frac{dK}{ds} = 0 \\iff \\sum_{i=1}^P \\frac{1}{s - p_i} = \\sum_{j=1}^Z \\frac{1}{s - z_j}',
              examTip:
                'Notice adding an open-loop pole pulls the Root Locus toward the RHP (less stable), whereas adding an open-loop LHP zero bends the Root Locus toward the LHP (more stable)!',
            },
            {
              id: 'chk-ct-rl3',
              label: 'Angle of departure/arrival, jω crossings & K-gain from magnitude condition',
              explanation:
                'At any complex pole p₀, angle of departure equals φ_d = 180° − ∑∠(p₀ − other poles) + ∑∠(p₀ − zeros). Similarly at a complex zero z₀, angle of arrival equals φ_a = 180° − ∑∠(z₀ − poles) + ∑∠(z₀ − other zeros). Closed-loop gain at any valid locus point s₁ calculates immediately via product of pole vector lengths divided by zero vector lengths: K = ∏|s₁ − p_i| / ∏|s₁ − z_j|.',
              formulaLatex: '\\phi_{\\text{dep}}(p_0) = 180^\\circ - \\sum\\angle(p_0 - p_i) + \\sum\\angle(p_0 - z_j), \\quad K = \\frac{\\prod |s - p_i|}{\\prod |s - z_j|}',
              examTip:
                'For 2 poles + 1 zero (e.g., K(s+z)/[(s+p₁)(s+p₂)]), complex branches break out and re-enter along an exact CIRCLE centered at −z with radius √((z−p₁)(z−p₂))!',
            },
          ],
          resources: [
            { id: 'res-ct-rl1', title: 'Routh-Hurwitz & Root Locus.pdf', kind: 'pdf', ref: 'PDF Library · CTRL-00C', pages: '16 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ctrl-freq',
      subjectId: 'sub-ctrl',
      title: 'Frequency-Domain Bode, Nyquist & Compensators',
      order: 4,
      topics: [
        {
          id: 'top-ctrl-bode',
          subjectId: 'sub-ctrl',
          chapterId: 'ch-ctrl-freq',
          title: 'Bode Plots, Polar/Nyquist Criterion, GM/PM & Lead-Lag Compensators',
          keyFormulaLatex: '\\text{GM} = \\frac{1}{|G(j\\omega_{pc})H(j\\omega_{pc})|}, \\quad \\text{PM} = 180^\\circ + \\angle G(j\\omega_{gc})H(j\\omega_{gc})',
          keyFormulaCaption: 'Gain margin and phase margin definitions in frequency domain',
          summary:
            'Asymptotic Bode magnitude & phase plots, minimum vs non-minimum phase systems, polar plots, Nyquist Z = N + P criterion, GM/PM, and Lead/Lag/Lag-Lead compensators.',
          theoryOverview:
            'Frequency-domain control maps s = jω onto logarithmic Bode magnitude/phase diagrams and complex polar/Nyquist contours. Asymptotic Bode slopes bend by −20 dB/dec per simple pole and +20 dB/dec per simple zero, starting at −20N dB/dec for Type N systems and locking initial low-frequency slope directly to steady-state error constants K_p/K_v/K_a.\n\nNyquist’s criterion Z = N + P tests absolute stability even for systems with open-loop RHP poles (P > 0) or transport delays e^{−sτ}, counting net clockwise encirclements N of the critical −1 + j0 point. Gain Margin and Phase Margin measure safety reserve to −1 + j0, guiding design of Phase-Lead compensators (speeding up response + raising PM) and Phase-Lag compensators (raising DC gain + lowering steady-state error).',
          keyTakeaways: [
            'Nyquist criterion: Z = N + P, where Z = closed-loop RHP poles (must equal 0 for stability), P = open-loop RHP poles inside the Nyquist D-contour, and N = net CLOCKWISE encirclements of (−1 + j0).',
            'Phase-lead network (s + z)/(s + p) with |z| < |p| adds positive phase peaking at geometric mean ω_m = √(zp) with maximum phase boost sin φ_m = (1 − α)/(1 + α) where α = z/p < 1.',
            'Bode gain margin > 1 (or > 0 dB) AND phase margin > 0° guarantee stability for minimum-phase open-loop stable systems (note ω_gc < ω_pc implies positive margins!).',
          ],
          commonPitfalls: [
            'Forgetting counterclockwise (−) vs clockwise (+) sign in Nyquist encirclement count N: counterclockwise encirclements around −1 + j0 mean negative N!',
            'Reading non-minimum phase systems (containing RHP zero or time delay e^{−sτ}) as having unique magnitude-slope-to-phase link—non-minimum phase drops phase much faster without altering magnitude!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ct-1',
              label: 'Bode asymptotic slope, corner frequencies & inferring G(s) from plot',
              explanation:
                'Rewrite factors in time-constant form (1 + s/ω_c). Low-frequency asymptote has slope −20N dB/dec intersecting 0 dB at ω = K_N^{1/N} (so DC gain or K_v/K_a reads straight off the low-frequency segment!). Every simple corner ω_c shifts slope by ±20 dB/dec; complex conjugate poles at ω_n bend by −40 dB/dec with resonant peak M_r = 1 / [2ζ√(1 − ζ²)] for ζ ≤ 0.707.',
              formulaLatex: '|G(j\\omega)|_{\\text{dB}} = 20\\log_{10}|G(j\\omega)|, \\quad M_r = \\frac{1}{2\\zeta\\sqrt{1-\\zeta^2}}\\text{ (}\\zeta \\le 0.707\\text{)}',
              examTip:
                'To find System Type from a Bode magnitude plot, divide the initial leftmost slope by −20 dB/dec; Type 1 has −20 dB/dec intersecting 0 dB at ω = K_v (if no lower corners exist)!',
            },
            {
              id: 'chk-ct-2',
              label: 'Polar plots & Nyquist stability Z = N + P (including s = 0 indentations)',
              explanation:
                'Polar plots trace G(jω) from ω = 0⁺ to ∞. Type N systems start from infinite magnitude at angle −90°N and terminate at origin (for P > Z) at angle −90°(P − Z). Around open-loop poles at s = 0, a small counterclockwise/rightward infinitesimal semicircle of radius ε → 0⁺ maps into a large CLOCKWISE circular arc of N·180° sweeping in the Nyquist plane.',
              formulaLatex: 'Z = N + P, \\quad \\omega_{gc}: |GH(j\\omega_{gc})|=1, \\quad \\omega_{pc}: \\angle GH(j\\omega_{pc})=-180^\\circ',
              examTip:
                'Transport lag e^{−sτ} leaves |GH(jω)| completely unchanged while subtracting −ωτ radians linearly from phase—immediately lowering ω_pc and shrinking GM!',
            },
            {
              id: 'chk-ct-3',
              label: 'Gain margin, phase margin & delay margin calculation',
              explanation:
                'Phase crossover ω_pc occurs where ∠GH(jω) = −180° (Im(GH) = 0 with Re < 0); Gain Margin GM = 1/|GH(jω_pc)| (or −20 log₁₀|GH(jω_pc)| dB). Gain crossover ω_gc occurs where |GH(jω)| = 1 (0 dB); Phase Margin PM = 180° + ∠GH(jω_gc). Maximum tolerable pure delay before instability equals τ_max = PM(rad) / ω_gc.',
              formulaLatex: '\\text{GM}_{\\text{dB}} = -20\\log_{10}|GH(j\\omega_{pc})|, \\quad \\tau_{\\max} = \\frac{\\text{PM}_{\\text{rad}}}{\\omega_{gc}}',
              examTip:
                'For a stable minimum-phase loop, increasing gain K moves both margins toward instability EXCEPT in conditionally stable systems where decreasing K can also destabilize!',
            },
            {
              id: 'chk-ct-4',
              label: 'Phase-Lead, Phase-Lag & Lag-Lead compensator design',
              explanation:
                'Lead compensator G_c(s) = (1 + aTs)/(1 + Ts) (a > 1, zero closer to origin than pole) acts like an approximate high-pass PD stage: boosts phase margin, shifts ω_gc higher (faster response), and peaks phase +φ_m = sin⁻¹[(a − 1)/(a + 1)] at ω_m = 1/(T√a) where |G_c(jω_m)| = √a. Lag compensator (0 < b < 1, pole closer to origin) boosts low-frequency gain (slashing e_ss) by 1/b while attenuating high frequencies by factor b near ω_gc to preserve stability margin.',
              formulaLatex: '\\omega_m = \\frac{1}{T\\sqrt{a}} = \\sqrt{z p}, \\quad \\sin\\phi_{\\max} = \\frac{1 - \\alpha}{1 + \\alpha}\\; (\\alpha = z/p < 1)',
              examTip:
                'Quick identification check for G_c(s) = (s + z)/(s + p): Lead has z < p (maximum positive phase at √(zp)); Lag has p < z (maximum negative phase at √(zp))!',
            },
          ],
          resources: [
            { id: 'res-ct-1', title: 'Control Stability Handbook.pdf', kind: 'pdf', ref: 'PDF Library · CTRL-01', pages: '26 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ctrl-ss',
      subjectId: 'sub-ctrl',
      title: 'State-Space Analysis & Pole Placement',
      order: 5,
      topics: [
        {
          id: 'top-ctrl-ss',
          subjectId: 'sub-ctrl',
          chapterId: 'ch-ctrl-ss',
          title: 'State Equations, Canonical Forms, Φ(t) & Kalman Rank Tests',
          keyFormulaLatex: '\\Phi(t) = e^{At} = \\mathcal{L}^{-1}\\{(sI - A)^{-1}\\}',
          keyFormulaCaption: 'State transition matrix via resolvent inverse Laplace transform',
          summary:
            'State equations ẋ = Ax + Bu, y = Cx + Du, CCF/OCF/modal realizations, state transition matrix Φ(t), Kalman controllability/observability tests, and state-feedback pole placement.',
          theoryOverview:
            'State-space modeling captures internal energy storage variables x(t) via coupled first-order matrix differential equations ẋ = Ax + Bu and y = Cx + Du, handling MIMO systems, time-varying dynamics, and non-zero initial conditions cleanly. Complete time evolution sums zero-input decay Φ(t)x(0) with zero-state convolution ∫_0^t Φ(t − τ)Bu(τ)dτ.\n\nTransfer function G(s) = C(sI − A)⁻¹B + D exposes only the subsystem that is simultaneously controllable from u and observable in y. Any pole-zero cancellation inside G(s) hides an internal mode detectable via Kalman’s rank tests on Q_c and Q_o. Complete state controllability guarantees arbitrary pole assignment via linear state feedback u = −Kx.',
          keyTakeaways: [
            'State transition matrix Φ(t) = e^{At} satisfies Φ(0) = I, Φ(t₁ + t₂) = Φ(t₁)Φ(t₂), Φ⁻¹(t) = Φ(−t), and dΦ(t)/dt = AΦ(t) (so Φ′(0) = A!).',
            'An nth-order system is completely state controllable iff rank([B  AB  A²B … A^{n−1}B]) = n, and completely observable iff rank([Cᵀ  AᵀCᵀ … (Aᵀ)^{n−1}Cᵀ]) = n.',
            'Similarity transformations z = P⁻¹x leave eigenvalues, characteristic polynomial, transfer function G(s), controllability, and observability completely unchanged.',
          ],
          commonPitfalls: [
            'Assuming BIBO stability from reduced G(s) implies internal asymptotic stability of A: an unstable uncontrollable or unobservable mode cancels in G(s) while still blowing up internally!',
            'Reversing signs on the bottom companion row in Controllable Canonical Form: for sⁿ + a₁s^{n−1} + … + a_n, bottom row of A is [−a_n, −a_{n−1}, …, −a₁].',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-ct-ss1',
              label: 'Controllable, observable & diagonal canonical realizations',
              explanation:
                'Transfer functions without direct feedthrough convert directly into Controllable Canonical Form (companion matrix A with negative denominator coefficients along the bottom row, B = [0…0 1]ᵀ, C = [b_n…b₁]) or its dual Observable Canonical Form (Aᵀ, Cᵀ, Bᵀ). Diagonal/modal form uses distinct eigenvalues λ_i along A’s diagonal via partial fractions, exposing uncontrollable/unobservable modes immediately as zeros in B or C.',
              formulaLatex: 'G(s) = C(sI - A)^{-1}B + D = \\frac{C\\,\\text{adj}(sI - A)\\,B}{\\det(sI - A)} + D',
              examTip:
                'Given a diagonal matrix A, any zero row in B renders that eigenvalue uncontrollable; any zero column in C renders it unobservable!',
            },
            {
              id: 'chk-ct-ss2',
              label: 'State transition matrix properties, eigenvalues & solution',
              explanation:
                'Compute Φ(t) = e^{At} via inverse Laplace of (sI − A)⁻¹, Cayley-Hamilton (e^{At} = α₀I + α₁A + …), or modal similarity P e^{Λt} P⁻¹. Because Φ(0) = I and Φ′(0) = A, MCQ candidates can be verified in 10 seconds without ever inverting a matrix!',
              formulaLatex: 'x(t) = \\Phi(t)x(0) + \\int_0^t \\Phi(t - \\tau) B u(\\tau)\\,d\\tau, \\quad \\Phi\'(0) = A',
              examTip:
                'Evaluate candidate Φ(t) matrices at t = 0 (must equal I) and differentiate at t = 0 (must equal A) for instant verification!',
            },
            {
              id: 'chk-ct-ss3',
              label: 'Kalman rank test, pole placement & full-order observer',
              explanation:
                'Construct controllability matrix Q_c = [B  AB  A²B … A^{n−1}B] and observability matrix Q_o = [Cᵀ  AᵀCᵀ … (Aᵀ)^{n−1}Cᵀ]ᵀ. Full rank n guarantees arbitrary closed-loop pole placement of (A − BK) via Ackermann’s formula and dual observer error decay (A − LC). Notice state feedback NEVER alters controllability, though it can alter observability!',
              formulaLatex: 'Q_c = [B \\; AB \\; \\cdots \\; A^{n-1}B], \\quad \\dot{x} = (A - BK)x + Br',
              examTip:
                'For SISO nth-order systems, Q_c and Q_o are square n×n matrices, so checking det(Q_c) ≠ 0 and det(Q_o) ≠ 0 is the fastest test.',
            },
          ],
          resources: [
            { id: 'res-ct-2', title: 'State Space Quick Sheet.pdf', kind: 'pdf', ref: 'PDF Library · CTRL-02', pages: '10 pages' },
          ],
        },
      ],
    },
  ],
};
