import type { Subject } from './types';

export const SYLLABUS_PART_2: Subject[] = [
  {
    id: 'sub-dc',
    code: 'DC',
    title: 'Digital Circuits',
    examWeightPercent: 10,
    overview:
      'Digital Circuits accounts for ~10% of GATE ECE marks and blends Boolean logic minimization with synchronous hardware timing. Syllabus scope includes Number Representations & Signed Arithmetic, Boolean Algebra & K-Maps, Combinational Blocks (MUX, decoders, comparators, carry-lookahead adders), Sequential Circuits (flip-flops, counters, shift registers, Mealy/Moore FSMs), Setup/Hold Timing & Clock Skew, Data Converters (R-2R/SAR/Flash/Dual-Slope), Memories (ROM/SRAM/DRAM), and CMOS Logic Families.',
    chapters: [
      {
        id: 'ch-dc-comb-seq',
        subjectId: 'sub-dc',
        title: 'Combinational, Sequential Logic, Timing & Converters',
        order: 1,
        topics: [
          {
            id: 'top-dc-comb',
            subjectId: 'sub-dc',
            chapterId: 'ch-dc-comb-seq',
            title: 'Number Systems, Boolean Algebra, CMOS & Combinational Blocks',
            keyFormulaLatex: '\\overline{A + B} = \\overline{A}\\cdot\\overline{B}, \\quad F(A,B,C) = \\sum m(\\dots)',
            keyFormulaCaption: 'De Morgan duality and canonical sum-of-minterms representation',
            summary:
              '2s complement arithmetic, overflow detection, K-maps, prime/essential implicants, MUX/decoders, adders, CMOS noise margin & memories.',
            theoryOverview:
              'Combinational digital logic produces outputs determined instantaneously (modulo gate propagation delay) by present inputs. Two’s complement representation unifies signed addition and subtraction using standard unsigned adders while offering a unique zero, spanning [−2^{N−1}, +(2^{N−1} − 1)]. Signed arithmetic overflow occurs strictly when adding two operands of identical sign yields a result of opposite sign—equivalently when C_in ⊕ C_out = 1 at the MSB.\n\nBoolean expressions minimize systematically via Karnaugh maps and Quine-McCluskey prime implicants, then map onto universal NAND/NOR topologies or 2^{n−1}:1 multiplexers via Shannon expansion. At the transistor level, static CMOS logic pairs a PMOS pull-up network (dual topology) with an NMOS pull-down network, drawing near-zero static power and consuming dynamic switching power P_dyn = α C_L V_DD² f.',
            keyTakeaways: [
              'An n-variable Boolean space contains 2ⁿ minterms and 2^{2ⁿ} distinct Boolean functions (e.g., 16 functions for 2 variables, 256 for 3 variables).',
              'NAND and NOR are functionally complete; self-dual functions satisfy f(x₁,…,xₙ) = f′(x₁′,…,xₙ′) and number 2^{2^{n−1}}.',
              'Dynamic CMOS power scales quadratically with V_DD and linearly with switching activity α, load capacitance C_L, and clock frequency f.',
            ],
            commonPitfalls: [
              'Treating carry-out C_out = 1 in 2s complement addition as signed overflow: C_out is only unsigned carry! Always check MSB C_in ⊕ C_out.',
              'Omitting static-1 hazards in minimal SOP implementations when adjacent minterm loops do not overlap—add consensus terms to eliminate glitches.',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-dc-c1',
                label: 'Number systems, 2s complement & signed overflow',
                explanation:
                  'In N-bit signed 2s complement, weight of the MSB is −2^{N−1} while remaining bits carry positive powers of 2. Sign-extension preserves value by copying the MSB leftwards. Subtracting A − B computes A + (~B) + 1; signed overflow triggers iff C_{N−1} ⊕ C_N = 1 (adding + and − can NEVER overflow).',
                formulaLatex: '\\text{Range}_{2\\text{s}} = [-2^{N-1},\\; 2^{N-1}-1], \\quad \\text{Overflow} = C_{N-1} \\oplus C_N',
                examTip:
                  'Watch for −2^{N−1} (e.g., −128 in 8-bit 2s complement): taking its 2s complement negation yields itself back due to asymmetry!',
              },
              {
                id: 'chk-dc-c2',
                label: 'Prime implicants, K-map minimization & don’t cares',
                explanation:
                  'A prime implicant (PI) is a maximal power-of-2 grouping not contained in any larger grouping; an essential prime implicant (EPI) covers at least one 1-minterm (never a don’t-care X!) that no other PI covers. Every minimal SOP must include all EPIs first, followed by the smallest cover of remaining 1-minterms. Dual POS minimization groups 0-maxterms identically.',
                formulaLatex: 'F(A,B,C) = A\\cdot F(1,B,C) + \\overline{A}\\cdot F(0,B,C)',
                examTip:
                  'Don’t-care conditions d(...) only assist in enlarging PI loops—never treat a don’t-care cell as needing mandatory coverage when identifying EPIs.',
              },
              {
                id: 'chk-dc-c3',
                label: 'MUX trees, decoders, comparators & carry-lookahead adders',
                explanation:
                  'A 2ⁿ:1 MUX implements any (n+1)-variable function by feeding the remaining variable (0, 1, D, D′) to data pins, or acts as a universal gate using tie-offs. Active-low decoders output minterm complements m_i′ (combine via NAND for SOP). Carry-Lookahead Adders eliminate ripple carry delay by precomputing propagate P_i = A_i ⊕ B_i and generate G_i = A_i B_i, yielding C_{i+1} = G_i + P_i C_i in constant two-level logic depth.',
                formulaLatex: 'C_{i+1} = G_i + P_i C_i, \\quad G_i = A_i B_i, \\quad P_i = A_i \\oplus B_i',
                examTip:
                  'Cascading k stages of M:1 MUXes to build a larger N:1 MUX requires ∑ ⌈N / M^i⌉ units; for 2:1 MUXes building N:1, always exactly N − 1 units.',
              },
              {
                id: 'chk-dc-c4',
                label: 'CMOS logic gates, noise margins & SRAM/DRAM memories',
                explanation:
                  'Static CMOS inverter switches around V_M ≈ V_DD/2 when (W/L)_p / (W/L)_n = μ_n / μ_p. Noise margins are NM_H = V_OH − V_IH and NM_L = V_IL − V_OL. A 6T SRAM cell stores each bit in cross-coupled inverters (fast, volatile, zero refresh); a 1T-1C DRAM cell stores charge on a trench capacitor (higher density, destructive read, periodic refresh needed).',
                formulaLatex: 'NM_H = V_{OH} - V_{IH}, \\quad NM_L = V_{IL} - V_{OL}, \\quad P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f',
                examTip:
                  'When counting CMOS transistors for an arbitrary Boolean function F = (A + B)C, count distinct literals in the uncomplemented/complemented pull-down network and multiply by 2 (e.g., 2-input NAND uses 4 transistors; 2-input AND uses 6).',
              },
            ],
            resources: [
              { id: 'res-dc-c1', title: 'Combinational Logic & Arithmetic.pdf', kind: 'pdf', ref: 'PDF Library · DC-02', pages: '16 pages' },
            ],
          },
          {
            id: 'top-dc-logic',
            subjectId: 'sub-dc',
            chapterId: 'ch-dc-comb-seq',
            title: 'Sequential FSMs, Counters, Timing & ADC/DAC',
            keyFormulaLatex: 'T_{\\text{clk}} \\ge t_{c\\text{-}q} + t_{\\text{comb,max}} + t_{\\text{setup}} - t_{\\text{skew}}',
            keyFormulaCaption: 'Setup time constraint for synchronous sequential pipelines',
            summary:
              'SR/JK/D/T flip-flops, excitation tables, synchronous/ripple counters, Mealy/Moore FSMs, setup/hold slack, and R-2R/SAR/Flash converters.',
            theoryOverview:
              'Sequential circuits introduce memory through edge-triggered flip-flops, making next states depend on both current state Q and inputs. Asynchronous (ripple) counters toggle successive stages from preceding flip-flop outputs—simple to wire but speed-limited by cumulative propagation delay N·t_pd and transient glitch states—whereas synchronous counters clock every flip-flop simultaneously.\n\nTiming closure in synchronous digital pipelines imposes two independent bounds: a setup constraint dictating maximum clock frequency f_max = 1/T_min (which improves with positive capture skew), and a frequency-independent hold constraint preventing fast launch data from corrupting the capture flip-flop on the same clock edge. Mixed-signal interfaces bridge digital words to analog voltages via R-2R ladders, Flash, SAR, and Dual-Slope converters.',
            keyTakeaways: [
              'A Mealy FSM responds immediately to input transitions (typically requiring N states for an N-bit overlapping sequence detector), whereas a Moore FSM updates outputs strictly on clock edges (requiring N + 1 states).',
              'Hold-time violations (t_cq,min + t_comb,min < t_hold + t_skew) CANNOT be cured by slowing down the clock frequency; only adding buffer delay or reducing skew fixes hold violations.',
              'Dual-slope integrating ADCs achieve highest noise immunity (rejecting 50/60 Hz hum when integration time T_1 is an integer multiple of 1/f_hum) at the slowest conversion speed.',
            ],
            commonPitfalls: [
              'Confusing positive vs negative clock skew: positive skew (t_clk2 − t_clk1 > 0) HELPS setup time (subtracted from RHS) but HURTS hold time (added to RHS).',
              'Assuming a mod-6 ripple counter divides duty cycle to 50% on its MSB—check the actual state count sequence to find MSB high vs low duration!',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-dc-1',
                label: 'Flip-flop characteristic & excitation tables (D, T, JK, SR)',
                explanation:
                  'Characteristic equations: Q⁺_D = D; Q⁺_T = T ⊕ Q; Q⁺_JK = JQ′ + K′Q; Q⁺_SR = S + R′Q (with SR=0 invalid). Excitation tables specify required inputs for a desired transition Q → Q⁺ (e.g., 0→1 needs J=1, K=X). To convert flip-flop A into B, express A’s inputs as Boolean functions of B’s inputs and Q.',
                formulaLatex: 'Q^+_{JK} = J\\overline{Q} + \\overline{K}Q, \\quad Q^+_T = T \\oplus Q',
                examTip:
                  'Level-triggered JK latches suffer from race-around when J=K=1 and clock pulse width t_pw > t_pd; master-slave or edge triggering eliminates it completely.',
              },
              {
                id: 'chk-dc-2',
                label: 'Mealy/Moore FSMs, shift registers & mod-N counters',
                explanation:
                  'A mod-N counter requires ⌈log₂ N⌉ flip-flops and divides clock frequency f_clk by N. Ring counter with n flip-flops has modulus n (unused states can lock up unless self-correcting); Johnson (twisted-ring, feeding Q′ back to D₀) counter has modulus 2n and glitch-free decoding. For self-starting FSM checks, trace all unused binary states to verify they eventually re-enter the main cycle.',
                formulaLatex: 'f_{\\text{out}} = \\frac{f_{\\text{clk}}}{N}, \\quad N_{\\text{Johnson}} = 2n, \\quad N_{\\text{Ring}} = n',
                examTip:
                  'When designing a truncated asynchronous mod-N counter (e.g., mod-10 BCD), detect binary state N (1010) via NAND gate tied to asynchronous active-low CLEAR!',
              },
              {
                id: 'chk-dc-3',
                label: 'Setup/hold timing constraints & clock skew',
                explanation:
                  'Setup time ensures launched data stabilizes at D₂ at least t_setup before the next rising capture clock edge: T_clk + t_skew ≥ t_cq,max + t_comb,max + t_setup. Hold time ensures new launched data does not overwrite D₂ before t_hold after the same edge: t_cq,min + t_comb,min ≥ t_hold + t_skew, where t_skew = t_capture − t_launch.',
                formulaLatex: 't_{c\\text{-}q,\\min} + t_{\\text{comb},\\min} \\ge t_{\\text{hold}} + t_{\\text{skew}}, \\quad f_{\\max} = \\frac{1}{T_{\\min}}',
                examTip:
                  'Watch the direction of data flow vs clock flow: if clock travels opposite to data, t_skew is negative (t_capture < t_launch), tightening setup and helping hold.',
              },
              {
                id: 'chk-dc-4',
                label: 'R-2R DAC, SAR, Flash & Dual-Slope ADCs',
                explanation:
                  'An n-bit DAC has resolution Δ = V_ref / 2ⁿ (or V_FS / (2ⁿ − 1) when V_FS is specified as max output) and full-scale output V_ref(1 − 2⁻ⁿ). Flash ADC runs in 1 clock cycle using 2ⁿ − 1 comparators; SAR ADC uses 1 comparator, 1 DAC, and takes n clock cycles; Counter-ramp ADC takes up to 2ⁿ − 1 cycles; Dual-Slope ADC takes up to 2^{n+1} cycles.',
                formulaLatex: '\\text{LSB} = \\frac{V_{\\text{ref}}}{2^n}, \\quad V_{\\text{FS}} = V_{\\text{ref}}\\left(1 - \\frac{1}{2^n}\\right), \\quad \\text{SQNR}_{\\max} = 6.02n + 1.76\\text{ dB}',
                examTip:
                  'Read carefully whether a problem defines Full-Scale Voltage V_FS as V_ref (so max DAC output is V_ref(2ⁿ−1)/2ⁿ) or as the actual max output for input 11...1!',
              },
            ],
            resources: [
              { id: 'res-dc-1', title: 'Digital Logic & FSM Notes.pdf', kind: 'pdf', ref: 'PDF Library · DC-01', pages: '20 pages' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'sub-ctrl',
    code: 'CTRL',
    title: 'Control Systems',
    examWeightPercent: 9,
    overview:
      'Control Systems contributes ~9% of GATE ECE and is among the highest-accuracy scoring subjects when mathematical criteria are applied cleanly. Core areas include Transfer Functions, Block Diagrams & Signal Flow Graphs (Mason Gain Formula), First/Second-Order Transient Response & Steady-State Errors, Routh-Hurwitz Stability, Root Locus Construction, Bode & Nyquist Frequency-Domain Plots, Lead/Lag/PID Compensators, and State-Space Modeling & Controllability/Observability.',
    chapters: [
      {
        id: 'ch-ctrl-stab',
        subjectId: 'sub-ctrl',
        title: 'Time-Domain, Frequency-Domain & State-Space',
        order: 1,
        topics: [
          {
            id: 'top-ctrl-bode',
            subjectId: 'sub-ctrl',
            chapterId: 'ch-ctrl-stab',
            title: 'Time Response, Routh, Root Locus, Bode, Nyquist & Compensators',
            keyFormulaLatex: 'M_p = e^{-\\frac{\\pi \\zeta}{\\sqrt{1-\\zeta^2}}}, \\quad GM = \\frac{1}{|G(j\\omega_{pc})H(j\\omega_{pc})|}',
            keyFormulaCaption: 'Second-order percent overshoot and Nyquist/Bode gain margin',
            summary:
              'Mason gain formula, steady-state error Kp/Kv/Ka, Routh array, root locus asymptotes, Bode/Nyquist margins, and lead-lag compensation.',
            theoryOverview:
              'Classical control evaluates closed-loop transfer functions T(s) = G(s)/[1 + G(s)H(s)] using both time-domain metrics and open-loop frequency portraits. Standard underdamped 2nd-order systems ω_n²/(s² + 2ζω_n s + ω_n²) exhibit peak time t_p = π/ω_d, percent overshoot dependent solely on damping ratio ζ, and 2% settling time t_s ≈ 4/(ζω_n). System Type (integrator multiplicity at s = 0) dictates steady-state tracking accuracy.\n\nStability analysis proceeds algebraically via Routh-Hurwitz sign counts, parametrically across gain K via Root Locus branches, and geometrically in the frequency domain via Bode and Nyquist plots. Phase and Gain Margins quantify proximity to instability (−1 + j0), guiding design of phase-lead networks (speeding up response) and phase-lag networks (reducing steady-state error).',
            keyTakeaways: [
              'System Type N (number of open-loop poles at s = 0 in unity-feedback G(s)) gives zero steady-state error for polynomial inputs of degree < N, finite error 1/K_N for degree = N, and ∞ for degree > N.',
              'Nyquist criterion: Z = N + P, where Z = closed-loop RHP poles (must be 0 for stability), P = open-loop RHP poles, and N = net CLOCKWISE encirclements of −1 + j0.',
              'A phase-lead compensator (s + z)/(s + p) with |z| < |p| adds positive phase peaking at ω_m = √(zp) with sin φ_m = (1 − α)/(1 + α) where α = z/p < 1.',
            ],
            commonPitfalls: [
              'Computing steady-state error e_ss directly via Kp/Kv/Ka on a NON-unity feedback system H(s) ≠ 1 without first reducing to equivalent unity feedback or writing E(s) = R(s) − C(s) directly!',
              'Reading Bode phase margin backwards: PM = 180° + ∠G(jω_gc)H(jω_gc) — if phase at gain crossover is −150°, PM = +30° (stable for minimum-phase open-loop stable plants).',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-ct-1',
                label: 'Block diagrams, Mason gain, transient metrics & steady-state error',
                explanation:
                  'Mason’s gain T = (∑ P_k Δ_k)/Δ sums over forward paths P_k multiplied by cofactor Δ_k (removing loops touching path P_k). For 2nd-order standard systems, damped frequency ω_d = ω_n√(1 − ζ²), peak time t_p = π/ω_d, and rise time (0→100%) is (π − cos⁻¹ζ)/ω_d. Static error constants K_p = lim_{s→0} G(s), K_v = lim_{s→0} sG(s), K_a = lim_{s→0} s²G(s) yield e_ss = 1/(1+K_p), 1/K_v, and 1/K_a respectively for unity feedback.',
                formulaLatex: 'T = \\frac{1}{\\Delta}\\sum_k P_k \\Delta_k, \\quad e_{ss,\\text{step}} = \\frac{1}{1+K_p}, \\quad e_{ss,\\text{ramp}} = \\frac{1}{K_v}',
                examTip:
                  'Adding a closed-loop zero near the origin increases overshoot without moving poles; adding derivative feedback increases ζ without altering ω_n.',
              },
              {
                id: 'chk-ct-2',
                label: 'Routh-Hurwitz special cases & frequency of oscillation',
                explanation:
                  'The number of RHP roots equals the number of sign changes in the first column of the Routh array. A zero in column 1 followed by nonzero elements is handled by substituting ε → 0⁺ (or reversing polynomial coefficients s → 1/s). An all-zero row reveals symmetric roots about the origin (conjugate jω pairs or ±σ); form auxiliary polynomial A(s) from the row immediately above, solve A(s)=0 for oscillating frequencies, and replace the zero row with dA/ds.',
                formulaLatex: 's^n + a_1 s^{n-1} + \\dots + a_n = 0 \\implies \\text{All }a_i > 0\\text{ (necessary)}',
                examTip:
                  'To verify whether all roots lie to the left of s = −σ₀ (relative stability), shift the polynomial via s = z − σ₀ and run Routh-Hurwitz in z!',
              },
              {
                id: 'chk-ct-3',
                label: 'Root locus asymptotes, centroid & breakaway points',
                explanation:
                  'Root locus traces closed-loop poles as gain K varies 0 → ∞ along points where ∠G(s)H(s) = ±(2k+1)180° and K = −1/[G(s)H(s)]. With P open-loop poles and Z finite zeros, (P − Z) branches go to infinity along angles (2k+1)180°/(P − Z) radiating from centroid σ_a = (∑p_i − ∑z_j)/(P − Z). Breakaway/break-in points satisfy dK/ds = 0 (or ∑ 1/(s−p_i) = ∑ 1/(s−z_j)) AND lie on valid real-axis locus segments.',
                formulaLatex: '\\sigma_a = \\frac{\\sum p_i - \\sum z_j}{P - Z}, \\quad \\theta_k = \\frac{(2k+1)180^\\circ}{P - Z}',
                examTip:
                  'Always reject candidate roots of dK/ds = 0 that yield negative K—only positive real K belongs to the standard 180° root locus!',
              },
              {
                id: 'chk-ct-4',
                label: 'Bode plots, Nyquist stability & Lead/Lag compensators',
                explanation:
                  'In Bode magnitude plots, each simple pole at ω_p bends slope by −20 dB/dec, each zero by +20 dB/dec; initial low-frequency slope is −20N dB/dec for Type N systems. Minimum-phase systems uniquely couple magnitude slope to phase (if crossover slope is −20 dB/dec, system usually enjoys healthy PM). Gain margin GM = 1/|GH(jω_pc)| where ∠GH = −180°. Lead compensators place zero closer to origin than pole (PD-like high-pass phase boost); Lag compensators place pole closer to origin (PI-like DC gain boost).',
                formulaLatex: '\\text{PM} = 180^\\circ + \\angle G(j\\omega_{gc})H(j\\omega_{gc}), \\quad \\omega_{\\max,\\text{lead}} = \\sqrt{z p}',
                examTip:
                  'For a non-minimum-phase plant containing an RHP zero or transport delay e^{−sτ}, phase shifts further negative without changing magnitude slope—compute GM and PM explicitly!',
              },
            ],
            resources: [
              { id: 'res-ct-1', title: 'Control Stability Handbook.pdf', kind: 'pdf', ref: 'PDF Library · CTRL-01', pages: '26 pages' },
            ],
          },
          {
            id: 'top-ctrl-ss',
            subjectId: 'sub-ctrl',
            chapterId: 'ch-ctrl-stab',
            title: 'State-Space Representation, Controllability & Observability',
            keyFormulaLatex: '\\Phi(t) = e^{At} = \\mathcal{L}^{-1}\\{(sI - A)^{-1}\\}',
            keyFormulaCaption: 'State transition matrix via resolvent inverse Laplace transform',
            summary:
              'State equations ẋ = Ax + Bu, y = Cx + Du, canonical realizations, state transition matrix Φ(t), and Kalman rank tests.',
            theoryOverview:
              'State-space modeling captures internal system energy variables x(t) via first-order matrix differential equations ẋ = Ax + Bu and y = Cx + Du, handling multi-input multi-output (MIMO) systems and non-zero initial conditions seamlessly. The complete time response sums the zero-input natural decay Φ(t)x(0) with the zero-state convolution integral ∫_0^t Φ(t − τ)Bu(τ)dτ.\n\nTransfer function matrix G(s) = C(sI − A)⁻¹B + D reflects only the controllable AND observable subsystem. Whenever a pole-zero cancellation occurs in G(s), an internal mode becomes either uncontrollable from u(t) or unobservable in y(t), detected rigorously via Kalman’s controllability and observability matrix rank tests.',
            keyTakeaways: [
              'State transition matrix Φ(t) = e^{At} satisfies Φ(0) = I, Φ(t₁ + t₂) = Φ(t₁)Φ(t₂), Φ⁻¹(t) = Φ(−t), and dΦ(t)/dt = AΦ(t).',
              'An nth-order system is completely state controllable iff rank([B  AB  A²B … A^{n−1}B]) = n, and completely observable iff rank([Cᵀ  AᵀCᵀ … (Aᵀ)^{n−1}Cᵀ]) = n.',
              'Similarity transformations z = P⁻¹x preserve eigenvalues, characteristic polynomial, transfer function, controllability, and observability.',
            ],
            commonPitfalls: [
              'Assuming BIBO stability from G(s) implies internal asymptotic stability of A: an unstable uncontrollable or unobservable mode can be canceled in G(s)!',
              'Reversing the sign of the last row in Controllable Canonical Form: for sⁿ + a₁s^{n−1} + … + a_n, bottom row of A is [−a_n, −a_{n−1}, …, −a₁].',
            ],
            weightage: 'Core',
            checklist: [
              {
                id: 'chk-ct-ss1',
                label: 'Controllable, observable & diagonal canonical realizations',
                explanation:
                  'Transfer functions without feedthrough convert directly into Controllable Canonical Form (companion matrix A with negative denominator coefficients along the bottom row, B = [0…0 1]ᵀ, C = [b_n…b₁]) or its dual Observable Canonical Form (Aᵀ, Cᵀ, Bᵀ). Diagonal/modal form uses distinct eigenvalues λ_i along A’s diagonal via partial fractions, making controllability/observability immediate by checking zero entries in B or C.',
                formulaLatex: 'G(s) = C(sI - A)^{-1}B + D = \\frac{C\\,\\text{adj}(sI - A)\\,B}{\\det(sI - A)} + D',
                examTip:
                  'Given a state-space system with diagonal A, any row of B equal to zero renders that mode uncontrollable, and any column of C equal to zero renders it unobservable.',
              },
              {
                id: 'chk-ct-ss2',
                label: 'State transition matrix properties, eigenvalues & solution',
                explanation:
                  'Compute Φ(t) = e^{At} via inverse Laplace of (sI − A)⁻¹, Cayley-Hamilton (e^{At} = α₀I + α₁A + …), or modal similarity P e^{Λt} P⁻¹. Its columns evaluated at t = 0 equal I and its derivatives at t = 0 equal A—letting you verify candidate Φ(t) choices in 10 seconds during MCQs without inverting any matrix!',
                formulaLatex: 'x(t) = \\Phi(t)x(0) + \\int_0^t \\Phi(t - \\tau) B u(\\tau)\\,d\\tau, \\quad \\Phi\'(0) = A',
                examTip:
                  'MCQ shortcut: evaluate candidate Φ(t) matrices at t = 0 (must equal I) and differentiate at t = 0 (must equal A)!',
              },
              {
                id: 'chk-ct-ss3',
                label: 'Kalman rank test for controllability & observability',
                explanation:
                  'Construct controllability matrix Q_c = [B  AB  A²B … A^{n−1}B] and observability matrix Q_o = [Cᵀ  AᵀCᵀ … (Aᵀ)^{n−1}Cᵀ]ᵀ. Full rank n guarantees arbitrary pole placement via state feedback u = −Kx (Ackermann’s formula) and asymptotic state reconstruction via Luenberger observer.',
                formulaLatex: 'Q_c = [B \\; AB \\; \\cdots \\; A^{n-1}B], \\quad Q_o = [C^T \\; A^T C^T \\; \\cdots \\; (A^T)^{n-1}C^T]^T',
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
  },
  {
    id: 'sub-comm',
    code: 'COMM',
    title: 'Communications',
    examWeightPercent: 10,
    overview:
      'Communications represents ~10% of GATE ECE marks and blends stochastic signal theory with system-level link budgets. Syllabus coverage includes Random Processes (WSS, autocorrelation, PSD), Analog Modulation & Receivers (AM, DSB-SC, SSB, FM/PM, superheterodyne, pre/de-emphasis, SNR figure of merit), Pulse/Baseband Systems (PCM, DPCM, DM, ISI & Nyquist pulse shaping), Matched Filter & Passband Digital Modulation (ASK, BPSK, QPSK, QAM, BFSK BER), and Information Theory & Error-Control Coding (Entropy, Shannon Capacity, Huffman, Linear Block & Cyclic Codes).',
    chapters: [
      {
        id: 'ch-comm-mod',
        subjectId: 'sub-comm',
        title: 'Random Processes, Modulation, Digital Links & Info Theory',
        order: 1,
        topics: [
          {
            id: 'top-comm-analog',
            subjectId: 'sub-comm',
            chapterId: 'ch-comm-mod',
            title: 'Analog Modulation, Receiver Noise, PCM & Baseband ISI',
            keyFormulaLatex: 'BW_{FM} = 2(\\Delta f + f_m), \\quad SQNR_{\\text{dB}} = 6.02n + 1.76',
            keyFormulaCaption: 'Carson FM bandwidth rule and full-scale sinusoidal PCM SQNR',
            summary:
              'AM/DSB-SC/SSB, FM Carson rule, superheterodyne image rejection, noise figure of merit, uniform PCM SQNR, and Nyquist ISI pulse shaping.',
            theoryOverview:
              'Analog modulation translates low-frequency baseband messages onto high-frequency carriers for efficient radiation and frequency-division multiplexing. Amplitude Modulation preserves carrier reference for inexpensive diode envelope detection at the expense of carrier power waste (maximum 33.3% efficiency at μ = 1), whereas DSB-SC and SSB eliminate carrier/redundant sidebands using coherent synchronous demodulation. Angle modulation (FM/PM) keeps constant envelope amplitude and trades excess RF bandwidth for quadratic baseband SNR gain.\n\nDigital baseband conversion samples, quantizes, and encodes analog waveforms into Pulse Code Modulation (PCM), where uniform quantization noise power Δ²/12 determines SQNR = (6.02n + 1.76) dB for full-scale sinusoids. Transmitting pulses through bandlimited channels causes Inter-Symbol Interference (ISI), eliminated by Nyquist raised-cosine pulse shaping.',
            keyTakeaways: [
              'AM total power P_t = P_c(1 + μ²/2); single-tone modulation efficiency η = μ²/(2 + μ²); sideband power is split equally between USB and LSB.',
              'Baseband SNR improvement (Figure of Merit γ): DSB-SC and SSB yield γ = 1 (coherent), standard AM gives γ = μ²/(2 + μ²), and wideband FM achieves γ = (3/2)β² (1.5β²).',
              'In a superheterodyne receiver with high-side injection f_LO = f_s + f_IF, image frequency is f_im = f_s + 2 f_IF.',
            ],
            commonPitfalls: [
              'Applying 6.02n + 1.76 dB blindly when the input signal is NOT a full-scale sinusoid (e.g., uniform or triangular waveform, or peak smaller than V_max)!',
              'Confusing FM (Δf = k_f m_max / 2π independent of modulating frequency f_m) with PM (Δf = k_p f_m m_max proportional to f_m).',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-cm-a1',
                label: 'AM, DSB-SC, SSB modulation efficiency, Hilbert & receiver noise',
                explanation:
                  'For multi-tone AM with modulation indices μ₁, μ₂, effective index μ_eff = √(μ₁² + μ₂² + …) must stay ≤ 1 to prevent envelope distortion. SSB cancels one sideband via phase-shift Hilbert transform m̂(t) (s_SSB = A_c[m(t)cos ω_c t ∓ m̂(t)sin ω_c t]) and saves 50% bandwidth over DSB-SC. Under coherent detection in AWGN, DSB-SC and SSB achieve identical output SNR = S_i / (N₀ B_m).',
                formulaLatex: 'P_t = P_c\\left(1 + \\frac{\\mu_{\\text{eff}}^2}{2}\\right), \\quad \\gamma_{AM} = \\frac{\\mu^2}{2 + \\mu^2}, \\quad \\gamma_{DSB/SSB} = 1',
                examTip:
                  'In AM envelope detection, RC time constant must satisfy 1/f_c ≪ RC ≪ 1/(2π f_m √(1/μ² − 1)) to avoid diagonal clipping.',
              },
              {
                id: 'chk-cm-a2',
                label: 'FM/PM deviation, Carson bandwidth, Pre-emphasis & Superheterodyne',
                explanation:
                  'Instantaneous frequency deviation Δf = k_f A_m / (2π) gives FM modulation index β = Δf / f_m. Narrowband FM (β ≪ 1) occupies 2f_m just like AM; wideband FM follows Carson’s rule BW = 2(Δf + f_m) = 2(β + 1)f_m. Because FM noise PSD grows parabolically as f² at discriminator output, pre-emphasis/de-emphasis boosts high frequencies prior to modulation to restore flat SNR. Superheterodyne receivers downconvert f_s to fixed f_IF = 455 kHz (AM) or 10.7 MHz (FM).',
                formulaLatex: 'BW_{FM} = 2(\\Delta f + f_m), \\quad f_{im} = f_s + 2 f_{IF}\\text{ (high-side LO)}',
                examTip:
                  'Doubling modulating amplitude A_m doubles Δf in both FM and PM; doubling modulating frequency f_m leaves Δf unchanged in FM (halving β) but doubles Δf in PM (leaving β unchanged)!',
              },
              {
                id: 'chk-cm-a3',
                label: 'PCM quantization SQNR, DPCM/DM & Nyquist ISI pulse shaping',
                explanation:
                  'An n-bit uniform quantizer with peak-to-peak span 2m_p has step Δ = 2m_p/2ⁿ, quantization noise power N_q = Δ²/12, and bit rate R_b = n f_s. Delta Modulation (1 bit/sample) avoids slope overload when step size × f_s ≥ |dm(t)/dt|_max. Zero-ISI transmission at symbol rate R_s requires Nyquist minimum bandwidth R_s/2; practical raised-cosine pulses with roll-off factor α ∈ [0, 1] occupy bandwidth B = (R_s/2)(1 + α).',
                formulaLatex: 'N_q = \\frac{\\Delta^2}{12}, \\quad B_{RC} = \\frac{R_s}{2}(1 + \\alpha), \\quad \\text{No slope overload} \\iff \\Delta f_s \\ge \\left|\\frac{dm}{dt}\\right|_{\\max}',
                examTip:
                  'Remember QAM/PSK symbol rate R_s = R_b / log₂(M), so raised-cosine passband RF bandwidth is R_s(1 + α) (double the baseband bandwidth!).',
              },
            ],
            resources: [
              { id: 'res-cm-a1', title: 'Analog & Pulse Modulation.pdf', kind: 'pdf', ref: 'PDF Library · COMM-02', pages: '18 pages' },
            ],
          },
          {
            id: 'top-comm-rand',
            subjectId: 'sub-comm',
            chapterId: 'ch-comm-mod',
            title: 'Random Processes, Matched Filter, Digital Modulation & Info Theory',
            keyFormulaLatex: '\\left(\\frac{S}{N}\\right)_{\\max} = \\frac{2 E_s}{N_0}, \\quad P_e = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)',
            keyFormulaCaption: 'Matched filter peak SNR and BPSK AWGN bit error probability',
            summary:
              'WSS random processes, Wiener-Khinchin PSD, matched filter receiver, BPSK/QPSK/QAM constellations, Shannon capacity, and Huffman/Hamming codes.',
            theoryOverview:
              'Stochastic signals in communication channels are modeled via Wide-Sense Stationary (WSS) random processes whose first- and second-order statistics remain time-invariant. By the Wiener-Khinchin theorem, Power Spectral Density S_X(f) forms a Fourier pair with autocorrelation R_X(τ), enabling linear system power routing S_Y(f) = |H(f)|² S_X(f) and direct computation of average power R_Y(0).\n\nOptimal coherent receivers correlate received noisy symbols through a Matched Filter h(t) = s(T − t), maximizing peak SNR = 2E_s/N₀ regardless of pulse waveform shape. Symbol error probabilities depend strictly on minimum constellation Euclidean distance d_min via Q(d_min/√(2N₀)). Finally, Shannon’s source and channel coding theorems establish entropy H(X) as the lossless compression bound and C = B log₂(1 + SNR) as the reliable transmission ceiling.',
            keyTakeaways: [
              'For a WSS process X(t) passed through LTI filter H(f): mean μ_Y = μ_X H(0), output PSD S_Y(f) = |H(f)|² S_X(f), and total output power E[Y²] = ∫ S_Y(f)df.',
              'Both BPSK and Gray-coded QPSK achieve identical bit error probability P_b = Q(√(2E_b/N₀)), while QPSK doubles spectral efficiency (2 bits/s/Hz Nyquist).',
              'Minimum E_b/N₀ required for arbitrarily reliable communication as B → ∞ (Shannon limit) equals ln(2) = −1.59 dB.',
            ],
            commonPitfalls: [
              'Confusing one-sided noise PSD N₀ with two-sided noise PSD N₀/2: total noise power in ideal bandpass filter of bandwidth B is 2·B·(N₀/2) = N₀ B!',
              'Mistaking Symbol Error Rate (SER) of QPSK for Bit Error Rate (BER): SER ≈ 2Q(√(2E_b/N₀)), whereas Gray-coded BER ≈ Q(√(2E_b/N₀)).',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-cm-1',
                label: 'WSS random processes, autocorrelation & Wiener-Khinchin PSD',
                explanation:
                  'A process X(t) is WSS iff E[X(t)] = μ_X is constant and R_X(t₁, t₂) = E[X(t₁)X(t₂)] depends only on lag τ = t₁ − t₂. Autocorrelation is even, peaks at R_X(0) = E[X²] = μ_X² + σ_X², and satisfies |R_X(τ)| ≤ R_X(0). Lim_{τ→∞} R_X(τ) = μ_X² for ergodic non-periodic processes. PSD S_X(f) = FT{R_X(τ)} is always real, even, and non-negative.',
                formulaLatex: 'S_X(f) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j2\\pi f\\tau}\\,d\\tau, \\quad R_X(0) = E[X^2(t)] = \\mu_X^2 + \\sigma_X^2',
                examTip:
                  'If X(t) has a non-zero DC mean μ_X, its PSD contains a Dirac impulse μ_X² δ(f) at f = 0; check R_X(∞) = μ_X² immediately!',
              },
              {
                id: 'chk-cm-2',
                label: 'Matched filter impulse response & peak SNR',
                explanation:
                  'Maximizing signal-to-noise power ratio at sampling instant t = T in white noise (PSD N₀/2) via Cauchy-Schwarz inequality yields optimal filter h_opt(t) = k · s(T − t) (a time-reversed, shifted replica of input pulse s(t)), equivalent to a correlation receiver. Peak output SNR equals 2E_s / N₀, independent of pulse shape—only pulse energy E_s matters.',
                formulaLatex: 'h_{\\text{opt}}(t) = s(T - t) \\iff H_{\\text{opt}}(f) = S^*(f)e^{-j2\\pi f T}, \\quad \\text{SNR}_{\\max} = \\frac{2E_s}{N_0}',
                examTip:
                  'For arbitrary colored noise with PSD S_N(f), the generalized matched filter whitens first: H(f) = S*(f)e^{-j2πfT} / S_N(f).',
              },
              {
                id: 'chk-cm-3',
                label: 'BPSK, QPSK, QAM, BFSK & MAP/ML decision boundaries',
                explanation:
                  'With equal prior probabilities, Maximum Likelihood (ML) minimizes error by picking the nearest constellation point in Euclidean distance; under unequal priors, MAP shifts the threshold toward the less-probable symbol by (N₀/2d) ln(P₀/P₁). Minimum pair distance d_min sets BER ≈ Q(d_min/√(2N₀)): antipodal BPSK (d_min = 2√E_b) outperforms orthogonal coherent BFSK (d_min = √(2E_b)) by 3 dB, and coherent OOK (d_min = √E_b) by 6 dB.',
                formulaLatex: 'P_{e,\\text{BPSK}} = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right), \\quad P_{e,\\text{BFSK,coh}} = Q\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\quad P_{e,\\text{DPSK}} = \\frac{1}{2}e^{-E_b/N_0}',
                examTip:
                  'For rectangular 16-QAM with minimum point spacing 2a, average symbol energy is E_s = 10 a² (general M-QAM: E_s = (M−1)a² · 2/3).',
              },
              {
                id: 'chk-cm-4',
                label: 'Entropy, mutual info, Huffman, Shannon capacity & Block codes',
                explanation:
                  'Source entropy H(X) = −∑ p_i log₂ p_i bits/symbol satisfies 0 ≤ H(X) ≤ log₂ M and sets the lower bound on average Huffman prefix-code length L_avg ≥ H(X). Mutual information I(X;Y) = H(X) − H(X|Y) = H(Y) − H(Y|X) reaches channel capacity C = max_{p(x)} I(X;Y) (e.g., 1 − H_2(p) bits/use for BSC). An (n, k) linear block code with generator G = [I_k | P] and parity-check H = [Pᵀ | I_{n−k}] has G Hᵀ = 0, detects d_min − 1 errors, and corrects ⌊(d_min − 1)/2⌋ errors.',
                formulaLatex: 'C = B \\log_2\\left(1 + \\frac{S}{N_0 B}\\right), \\quad G H^T = 0, \\quad t_{\\text{correct}} = \\left\\lfloor \\frac{d_{\\min}-1}{2} \\right\\rfloor',
                examTip:
                  'For single-error-correcting Hamming codes with m parity bits, n = 2ᵐ − 1, k = n − m, d_min = 3, and syndrome S = r Hᵀ directly equals the column of H matching the flipped bit!',
              },
            ],
            resources: [
              { id: 'res-cm-1', title: 'Digital Comm & Info Theory.pdf', kind: 'pdf', ref: 'PDF Library · COMM-01', pages: '25 pages' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'sub-emt',
    code: 'EMT',
    title: 'Electromagnetics',
    examWeightPercent: 8,
    overview:
      'Electromagnetics carries ~8% of GATE ECE weightage and tests crisp mastery of Maxwell’s equations and distributed wave propagation. Core pillars include Electrostatic/Magnetostatic Laws & Maxwell’s Equations, Boundary Conditions, Uniform Plane Waves (lossless/lossy media, skin depth, polarization, Poynting theorem, normal/oblique reflection & Brewster angle), Transmission Lines (Z_in, VSWR, Smith chart, quarter-wave & stub matching), Rectangular Waveguides (TE/TM cutoff, phase/group velocity, wave impedance), Antennas (Hertzian/half-wave dipoles, directivity, effective aperture, Friis equation), and Optical Fiber Acceptance/NA.',
    chapters: [
      {
        id: 'ch-emt-waves',
        subjectId: 'sub-emt',
        title: 'Maxwell Equations, Plane Waves, Transmission Lines & Antennas',
        order: 1,
        topics: [
          {
            id: 'top-emt-maxwell',
            subjectId: 'sub-emt',
            chapterId: 'ch-emt-waves',
            title: 'Maxwell Equations, Boundary Conditions & Plane Waves',
            keyFormulaLatex: '\\nabla \\times \\mathbf{H} = \\mathbf{J} + \\frac{\\partial \\mathbf{D}}{\\partial t}, \\quad \\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}}',
            keyFormulaCaption: 'Ampere-Maxwell law with displacement current and good-conductor skin depth',
            summary:
              'Maxwell equations, electromagnetic boundary conditions, Helmholtz wave equation, intrinsic impedance η, Poynting theorem, polarization, and Brewster angle.',
            theoryOverview:
              'Maxwell’s four equations unify time-varying electric and magnetic fields: Faraday’s law links changing magnetic flux to rotational E, while Ampère-Maxwell’s law introduces displacement current ∂D/∂t so continuity holds even across capacitors. In source-free linear isotropic media, curl elimination yields the Helmholtz wave equation governing transverse electromagnetic (TEM) plane waves where E, H, and propagation unit vector â_k form a right-handed triad â_k × E = η H.\n\nWave behavior hinges on loss tangent σ/(ωε): lossless dielectrics propagate unattenuated at v_p = 1/√(με), whereas good conductors (σ ≫ ωε) attenuate exponentially over skin depth δ = 1/√(πfμσ) with E leading H by 45°. At planar dielectric boundaries, tangential fields match continuously, producing Fresnel reflection coefficients, Total Internal Reflection (TIR), and zero-reflection Brewster polarization.',
            keyTakeaways: [
              'In ANY TEM uniform plane wave, E ⊥ H ⊥ â_k, with H = (1/η)(â_k × E) and time-average Poynting power flow S_avg = ½ Re(E × H*).',
              'Good conductor regime (σ/(ωε) ≫ 1): α ≈ β ≈ √(πfμσ) = 1/δ, intrinsic impedance η_c = (1 + j)/(σδ) ∠ 45°, and phase velocity v_p = ωδ.',
              'Total Internal Reflection occurs only when traveling from denser to rarer medium (n₁ > n₂) at θ_i ≥ θ_c = sin⁻¹(n₂/n₁); Brewster angle occurs for parallel (TM) polarization at tan θ_B = √(ε₂/ε₁).',
            ],
            commonPitfalls: [
              'Forgetting that oblique incidence Brewster angle (zero reflection) exists ONLY for parallel (TM) polarization in non-magnetic media (μ₁ = μ₂), NOT for perpendicular (TE) polarization!',
              'Reading polarization handedness (RHCP vs LHCP) without checking wave propagation direction: always point your thumb along +â_k and curl fingers in the direction E rotates over time.',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-em-t1',
                label: 'Maxwell differential/integral forms & boundary conditions',
                explanation:
                  'Differential Maxwell laws (∇·D = ρ_v, ∇·B = 0, ∇×E = −∂B/∂t, ∇×H = J + ∂D/∂t) enforce continuity equation ∇·J = −∂ρ_v/∂t. Across an interface with normal n̂ pointing from medium 2 into medium 1: tangential E is always continuous (E₁t = E₂t); normal D jumps by surface charge n̂·(D₁ − D₂) = ρ_s; tangential H jumps by surface current n̂×(H₁ − H₂) = K; normal B is always continuous (B₁n = B₂n). Inside a perfect electric conductor (PEC), E = 0 and H = 0.',
                formulaLatex: 'E_{1t} = E_{2t}, \\quad \\hat{n} \\times (\\mathbf{H}_1 - \\mathbf{H}_2) = \\mathbf{K}, \\quad \\hat{n} \\cdot (\\mathbf{D}_1 - \\mathbf{D}_2) = \\rho_s',
                examTip:
                  'Inside a parallel-plate capacitor with leaky dielectric (σ, ε), ratio of conduction current to displacement current equals σ / (ωε), and total current stays continuous.',
              },
              {
                id: 'chk-em-t2',
                label: 'Plane waves, skin depth, polarization, Poynting & Brewster angle',
                explanation:
                  'General propagation constant γ = α + jβ = √(jωμ(σ + jωε)). Polarization traces the tip of E(t) at fixed position: linear if E_x and E_y are in phase (0° or 180°); circular if amplitudes match and phase differs by ±90°; elliptical otherwise. At normal incidence between η₁ and η₂, Γ = (η₂ − η₁)/(η₂ + η₁) and transmitted fraction is 1 − |Γ|². At oblique incidence, parallel polarization hits zero reflection at Brewster angle θ_B = tan⁻¹(n₂/n₁).',
                formulaLatex: '\\mathbf{S}_{\\text{avg}} = \\frac{1}{2}\\operatorname{Re}(\\mathbf{E} \\times \\mathbf{H}^*) = \\frac{|\\mathbf{E}_0|^2}{2|\\eta|}\\cos\\theta_\\eta\\,e^{-2\\alpha z}\\hat{a}_k',
                examTip:
                  'Check cos θ_η in lossy media! In lossless dielectrics θ_η = 0°, so S_avg = |E₀|²/(2η), whereas in good conductors θ_η = 45°.',
              },
            ],
            resources: [
              { id: 'res-em-m1', title: 'Maxwell & Plane Waves.pdf', kind: 'pdf', ref: 'PDF Library · EMT-02', pages: '18 pages' },
            ],
          },
          {
            id: 'top-emt-tline',
            subjectId: 'sub-emt',
            chapterId: 'ch-emt-waves',
            title: 'Transmission Lines, Smith Chart, Waveguides, Fibers & Antennas',
            keyFormulaLatex: '\\Gamma_L = \\frac{Z_L - Z_0}{Z_L + Z_0}, \\quad \\text{VSWR} = \\frac{1 + |\\Gamma_L|}{1 - |\\Gamma_L|}',
            keyFormulaCaption: 'Load reflection coefficient and voltage standing wave ratio',
            summary:
              'Lossless/distortionless transmission line Z_in, VSWR, Smith chart, stub matching, rectangular waveguide TE/TM modes, optical fibers, and Friis antenna link.',
            theoryOverview:
              'Transmission lines guide TEM waves across distributed per-unit-length R, L, G, C parameters: characteristic impedance Z₀ = √[(R + jωL)/(G + jωC)] simplifies to real √(L/C) for lossless lines and distortionless lines (RC = LG). Mismatched terminations Z_L ≠ Z₀ reflect power |Γ_L|², forming standing wave patterns with adjacent voltage maxima separated by λ/2 and adjacent max-to-min separated by λ/4.\n\nHollow rectangular metallic waveguides cannot support TEM waves and instead propagate TE_mn and TM_mn modes strictly above cutoff f_c,mn, exhibiting dispersive v_p > c and v_g < c with v_p v_g = v². Finally, radiating antennas convert guided waves into far-field spherical power scaled by directivity D, radiation efficiency e_r, and Friis free-space path loss (λ / 4πR)².',
            keyTakeaways: [
              'Lossless λ/4 transformer satisfies Z_in = Z₀² / Z_L (inverting short ↔ open and converting complex matching to geometric mean Z₀ = √(R_in R_L)); λ/2 sections repeat Z_in = Z_L transparently.',
              'Dominant mode of a rectangular waveguide with broad wall a > b is TE₁₀ with cutoff f_c = v/(2a), cutoff wavelength λ_c = 2a, and TE₀₀/TM₀₀/TM₁₀/TM₀₁ do NOT exist!',
              'Isotropic radiator effective aperture is A_em = λ²/(4π); general lossless antenna satisfies G = (4π / λ²) A_em (Hertzian dipole D = 1.5; λ/2 dipole D = 1.64 or 2.15 dBi, R_rad ≈ 73 Ω).',
            ],
            commonPitfalls: [
              'Rotating the wrong direction on a Smith Chart: moving TOWARD THE GENERATOR goes CLOCKWISE by 2βd = 4πd/λ; moving TOWARD THE LOAD goes COUNTERCLOCKWISE.',
              'Using R_L = V_max / I_max for load resistance! At a resistive load Z_L > Z₀, V_max occurs at the load (so Z_L = Z₀ · VSWR), whereas if Z_L < Z₀, V_min occurs at the load (so Z_L = Z₀ / VSWR).',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-em-t3',
                label: 'Transmission lines, VSWR, Smith chart & stub matching',
                explanation:
                  'Input impedance at distance l from load is Z_in(l) = Z₀[Z_L + jZ₀ tan(βl)] / [Z₀ + jZ_L tan(βl)]. Short-circuited lossless stub has purely reactive Z_sc = jZ₀ tan(βl); open-circuited stub has Z_oc = −jZ₀ cot(βl). On the normalized Smith chart (z = Z/Z₀), constant-|Γ| VSWR circles intersect the positive real axis at r = VSWR (where V_max lies) and negative real axis at r = 1/VSWR (where V_min lies). Single-shunt-stub matching places a stub at distance d where real part y_in = 1 + jb, then cancels jb using stub susceptance −jb.',
                formulaLatex: 'Z_{in}(l) = Z_0 \\frac{Z_L + jZ_0\\tan(\\beta l)}{Z_0 + jZ_L\\tan(\\beta l)}, \\quad Z_{\\lambda/4} = \\frac{Z_0^2}{Z_L}',
                examTip:
                  'Power absorbed by a mismatched load equals P_inc(1 − |Γ_L|²); distortionless lines satisfy R/L = G/C giving α = √(RG) and frequency-independent Z₀ = √(L/C).',
              },
              {
                id: 'chk-em-t4',
                label: 'Rectangular waveguide TE/TM cutoff, phase/group velocity & impedance',
                explanation:
                  'Rectangular guide of cross-section a × b supports TE_mn (m, n ≥ 0, not both 0) and TM_mn (m, n ≥ 1) with cutoff f_c,mn = (v/2)√((m/a)² + (n/b)²). For f > f_c, guide propagation factor β_g = β√(1 − (f_c/f)²), guide wavelength λ_g = λ/√(1 − (f_c/f)²), v_p = v/√(1 − (f_c/f)²), and v_g = v√(1 − (f_c/f)²). Wave impedances follow η_TE = η / √(1 − (f_c/f)²) > η and η_TM = η √(1 − (f_c/f)²) < η.',
                formulaLatex: 'f_{c,mn} = \\frac{v}{2}\\sqrt{\\left(\\frac{m}{a}\\right)^2 + \\left(\\frac{n}{b}\\right)^2}, \\quad v_p v_g = v^2',
                examTip:
                  'Below cutoff (f < f_c), modes become evanescent with attenuation α_g = (2π f_c / v)√(1 − (f/f_c)²) and purely reactive wave impedance.',
              },
              {
                id: 'chk-em-t5',
                label: 'Dipole antennas, Friis link formula & optical fiber NA',
                explanation:
                  'Far-field radiation starts beyond r > 2D²/λ where E_θ and H_φ decay as 1/r. Antenna Gain G = η_rad D links to effective aperture A_em = (λ²/4π)G, yielding Friis transmission power P_r = P_t G_t G_r (λ / 4πR)² under matched polarization. In step-index optical fibers with core n₁ > cladding n₂, total internal reflection confines rays entering within acceptance half-angle θ_a satisfying Numerical Aperture NA = n₀ sin θ_a = √(n₁² − n₂²).',
                formulaLatex: 'P_r = P_t G_t G_r \\left(\\frac{\\lambda}{4\\pi R}\\right)^2, \\quad \\text{NA} = \\sqrt{n_1^2 - n_2^2} \\approx n_1\\sqrt{2\\Delta}',
                examTip:
                  'Watch whether antenna radiation resistance is referenced to half-wave dipole (73 Ω, D = 1.64) or Hertzian short dipole (80π²(dl/λ)², D = 1.5).',
              },
            ],
            resources: [
              { id: 'res-em-t1', title: 'Transmission Lines & Waves.pdf', kind: 'pdf', ref: 'PDF Library · EMT-01', pages: '23 pages' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'sub-ga',
    code: 'GA',
    title: 'General Aptitude',
    examWeightPercent: 15,
    overview:
      'General Aptitude carries a guaranteed 15% of total GATE ECE marks (15 marks out of 100: five 1-mark and five 2-mark questions) and consistently delivers the highest return per minute invested. Scope spans four official pillars: Verbal Aptitude (grammar, vocabulary, sentence completion, reading inference), Quantitative Aptitude (number properties, ratios, percentages, averages, time-work-distance, mensuration, logarithms/progressions), Analytical Aptitude (logic deduction, combinatorics, probability, Venn diagrams, data interpretation), and Spatial Aptitude (mirroring, rotations, paper folding/cutting, 3D nets).',
    chapters: [
      {
        id: 'ch-ga-quant',
        subjectId: 'sub-ga',
        title: 'Verbal, Quantitative, Analytical & Spatial Aptitude',
        order: 1,
        topics: [
          {
            id: 'top-ga-core',
            subjectId: 'sub-ga',
            chapterId: 'ch-ga-quant',
            title: 'Quantitative, Analytical, Spatial & Verbal Reasoning',
            keyFormulaLatex: '\\binom{n}{r} = \\frac{n!}{r!(n-r)!}, \\quad \\text{Speed}_{\\text{avg}} = \\frac{2 v_1 v_2}{v_1 + v_2}',
            keyFormulaCaption: 'Combinatorial selection and harmonic mean speed over equal distances',
            summary:
              'Percentages, ratios, work/time, speed/distance, combinatorics, data interpretation charts, spatial paper folding, and verbal inference.',
            theoryOverview:
              'General Aptitude rewards disciplined problem structuring and elimination of subtle wording traps rather than advanced formulas. Quantitative questions frequently combine percentage/ratio scaling with mensuration (cones, cylinders, spheres, triangle similarity) or arithmetic/geometric progressions. Analytical problems test multi-constraint seating, syllogisms, Venn inclusion-exclusion, and reading multi-axis bar/pie charts accurately.\n\nSpatial Aptitude has grown prominently in recent GATE papers, testing mental transformation of 2D/3D sheets: paper folding/punching symmetries, unfolded cube faces, and rotational matching. Verbal Aptitude evaluates contextual precision, subject-verb agreement, preposition usage, and logical deduction strictly supported by passage statements.',
            keyTakeaways: [
              'Equal distances at speeds v₁ and v₂ yield harmonic mean average speed 2v₁v₂/(v₁+v₂); equal durations at v₁ and v₂ yield arithmetic mean (v₁+v₂)/2.',
              'Successive percentage changes +a% and +b% never simply add—net change equals (a + b + ab/100)%; raising by +x% then dropping by −x% ALWAYS produces a net loss of x²/100%.',
              'In verbal inference questions, eliminate any choice that relies on real-world assumptions external to the given passage.',
            ],
            commonPitfalls: [
              'Reading pie/bar charts without verifying whether totals differ across years: a smaller percentage slice of a doubled pie total can represent a larger absolute count!',
              'Confusing permutations (order matters, P(n,r)) with combinations (order ignored, C(n,r)) or overlooking identical items dividing by k!.',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-ga-1',
                label: 'Percentages, ratios, work-time, speed-distance & progressions',
                explanation:
                  'Model work problems via additive daily rates (1/T_A + 1/T_B = 1/T_both) or LCM total-work units to avoid fractions. For AP/GP series, use S_n = (n/2)[2a + (n−1)d] and S_∞ = a/(1−r) (|r| < 1). For relative speed, speeds add when moving in opposite directions and subtract in the same direction; clock hands overlap every 65(5/11) minutes.',
                formulaLatex: '\\text{Net }\\% = a + b + \\frac{ab}{100}, \\quad |\\text{Clock angle}| = \\left|30H - \\frac{11}{2}M\\right|',
                examTip:
                  'For mixing ratios or weighted averages, alligation ratio (high − mean) : (mean − low) finds mixture proportions in seconds.',
              },
              {
                id: 'chk-ga-2',
                label: 'Permutations, combinations, Venn & basic probability',
                explanation:
                  'Linear arrangements of n distinct items equal n!; circular arrangements equal (n − 1)! (divide by 2 if clockwise/anticlockwise necklaces are equivalent). Distributing n identical items into r distinct bins allows C(n + r − 1, r − 1) ways (stars & bars). Two- and three-set Venn inclusion-exclusion prevents double-counting overlaps.',
                formulaLatex: '|A \\cup B \\cup C| = \\sum |A_i| - \\sum |A_i \\cap A_j| + |A \\cap B \\cap C|',
                examTip:
                  'For "at least one" probability or counting questions, compute 1 − P(none) / Total − count(none) instead of summing multiple overlapping cases.',
              },
              {
                id: 'chk-ga-3',
                label: 'Data interpretation charts & spatial paper folding/nets',
                explanation:
                  'For punched folded paper problems, unfold backward one fold at a time, reflecting every existing hole across the crease line as a mirror axis. For unfolded 3D cube nets, opposite faces are separated by exactly one square in a straight strip of 3, or lie at an L-knight-move equivalent; two opposite faces can NEVER share an edge in any valid view.',
                formulaLatex: '\\text{Reflection across vertical/horizontal crease: } (x,y) \\mapsto (-x,y)\\text{ or }(x,-y)',
                examTip:
                  'In 3D spatial rotation/net questions, track the relative handedness (clockwise order) of three mutually adjacent corner faces—rotations never mirror handedness!',
              },
              {
                id: 'chk-ga-4',
                label: 'Verbal grammar, analogy, inference & sentence completion',
                explanation:
                  'Check subject-verb agreement across intervening prepositional phrases ("The quality of the signals IS...", not "are"), conditional tense consistency, and parallel modifiers. In sentence completion, spot contrast markers (although, despite, notwithstanding, whereas) vs reinforcement markers (moreover, consequently, hence). For analogies, state the exact directional relationship sentence before checking choices.',
                examTip:
                  'Watch subtle quantifier traps in logical deduction ("Only A are B" means All B are A—not All A are B!).',
              },
            ],
            resources: [
              { id: 'res-ga-1', title: 'GATE GA 15-Mark Strategy.pdf', kind: 'pdf', ref: 'PDF Library · GA-01', pages: '12 pages' },
            ],
          },
        ],
      },
    ],
  },
];
