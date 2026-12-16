import type { Subject } from '../types';

export const SUBJECT_DC: Subject = {
  id: 'sub-dc',
  code: 'DC',
  title: 'Digital Circuits',
  examWeightPercent: 10,
  overview:
    'Digital Circuits accounts for ~10% of GATE ECE marks and builds systematically from binary number systems and Boolean algebra up through combinational arithmetic, CMOS/TTL/ECL logic families & memories, sequential counters & Mealy/Moore FSMs, synchronous static timing analysis, and high-speed DAC/ADC data converters.',
  chapters: [
    {
      id: 'ch-dc-num-bool',
      subjectId: 'sub-dc',
      title: 'Number Systems, Codes & Boolean Algebra',
      order: 1,
      topics: [
        {
          id: 'top-dc-num-bool',
          subjectId: 'sub-dc',
          chapterId: 'ch-dc-num-bool',
          title: 'Radix Conversion, Signed Complements, Codes & Boolean Minimization',
          keyFormulaLatex: '\\overline{A + B} = \\overline{A}\\cdot\\overline{B}, \\quad \\text{Overflow}_{2\\text{s}} = C_{N-1} \\oplus C_N',
          keyFormulaCaption: 'De Morgan duality and signed 2s complement overflow detection',
          summary:
            'Zero-to-hero digital fundamentals: base-r arithmetic, 1s/2s complements, Gray/BCD/Excess-3/Hamming codes, Boolean laws, Shannon expansion, K-maps, PI/EPI, Quine-McCluskey & hazards.',
          theoryOverview:
            'Digital computation begins with positional radix-r number representation and signed binary encoding. Sign-magnitude and 1s complement suffer from dual zero (+0 and −0), whereas 2s complement offers unique zero, natural unsigned adder hardware compatibility, and asymmetric range [−2^{N−1}, +(2^{N−1} − 1)]. Specialized codes minimize switching errors (Gray code transitions only 1 bit per step) or detect/correct bit flips (Hamming parity).\n\nBoolean algebra manipulates binary variables under idempotence, absorption, consensus (XY + X′Z + YZ = XY + X′Z), and De Morgan duality. Multi-variable expressions minimize graphically using Karnaugh maps (identifying Prime Implicants and Essential Prime Implicants) or algorithmically via Quine-McCluskey tabular matching, with redundant consensus loops inserted to eliminate static logic hazards.',
          keyTakeaways: [
            'An n-variable Boolean space holds $2^n$ minterms and $2^{2^n}$ total functions (e.g., 16 functions for n=2, 256 for n=3, 65536 for n=4).',
            'Self-dual functions obey f(x₁,…,xₙ) = f′(x₁′,…,xₙ′) and number exactly $2^{2^{n-1}}$; neutral functions have equal 1s and 0s.',
            'Minimum NAND/NOR realization counts: AND→2 NAND, OR→3 NAND, EXOR→4 NAND, EXNOR→5 NAND.',
          ],
          commonPitfalls: [
            'Treating unsigned carry-out C_out = 1 in 2s complement addition as signed overflow: signed overflow happens ONLY when C_{N−1} ⊕ C_N = 1 (adding same-sign operands flips sign)!',
            'Treating don’t-care cells X as mandatory minterms when checking if a Prime Implicant is Essential—EPIs apply strictly to required 1-minterms!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-dc-nb1',
              label: 'Radix-r conversion, 2s complement arithmetic & signed overflow',
              explanation:
                'In N-bit 2s complement, MSB has weight −2^{N−1} while lower bits have positive weights 2^{N−2}…2⁰. Sign extension copies the MSB leftward cleanly. Subtraction A − B computes A + (~B) + 1; overflow occurs iff both inputs have identical MSB and the sum MSB flips (equivalently C_{in} ⊕ C_{out} at the MSB).',
              formulaLatex: '\\text{Range}_{2\\text{s}} = [-2^{N-1},\\; 2^{N-1}-1], \\quad \\text{Sign Ext: copy MSB}',
              examTip:
                'To solve unknown radix equations like $(123)_r = (38)_{10}$, expand powers 1·r² + 2·r + 3 = 38 and verify every digit < radix r!',
            },
            {
              id: 'chk-dc-nb2',
              label: 'BCD, Excess-3, Gray code & Hamming error-correcting distance',
              explanation:
                'Binary-to-Gray preserves MSB and XORs adjacent bits G_k = B_{k+1} ⊕ B_k. Excess-3 (self-complementing BCD + 3) and 8421 BCD are unweighted/weighted decimal codes (BCD adds +6 correction whenever nibble > 9 or carry occurs). Minimum Hamming distance d_min between valid codewords detects (d_min − 1) errors and corrects ⌊(d_min − 1)/2⌋ errors.',
              formulaLatex: 'G_i = B_{i+1} \\oplus B_i, \\quad 2^p \\ge m + p + 1\\text{ (Hamming parity bits }p\\text{)}',
              examTip:
                'Remember that Excess-3, 2421, and 84-2-1 are self-complementing codes (bitwise NOT gives 9s complement of the decimal digit!).',
            },
            {
              id: 'chk-dc-nb3',
              label: 'Boolean axioms, universal NAND/NOR, self-dual & symmetric functions',
              explanation:
                'Consensus theorem eliminates redundant term YZ in XY + X′Z + YZ (SOP) and (X+Y)(X′+Z)(Y+Z) (POS). NAND and NOR are functionally complete; a function is universal iff it is neither 0-preserving, 1-preserving, linear, monotonic, nor self-dual (Post’s criterion). Symmetric functions depend solely on the weight (number of 1s) of inputs.',
              formulaLatex: 'XY + \\overline{X}Z + YZ = XY + \\overline{X}Z, \\quad \\#\\text{Self-dual} = 2^{2^{n-1}}',
              examTip:
                'Count EXOR gates modulo 2 fast: A ⊕ A = 0, A ⊕ 1 = A′, and associative chain XOR equals odd-parity detector!',
            },
            {
              id: 'chk-dc-nb4',
              label: 'K-maps (PI, EPI, RPI), Quine-McCluskey & static hazards',
              explanation:
                'Every minimal SOP includes all Essential Prime Implicants (covering a 1-cell uniquely) plus smallest non-redundant cover of remaining 1-cells. Static-1 hazard occurs when switching 1 bit between two adjacent 1-minterms placed in separate non-overlapping K-map loops; eliminate it by adding the overlapping consensus loop.',
              formulaLatex: 'F_{\\text{SOP}} = \\sum m(\\dots) + \\sum d(\\dots), \\quad F_{\\text{POS}} = \\prod M(\\dots) \\cdot \\prod D(\\dots)',
              examTip:
                'Notice that number of literals in minimal SOP can differ from minimal POS—always minimize BOTH when asked for "minimum gate count"!',
            },
          ],
          resources: [
            { id: 'res-dc-nb1', title: 'Number Systems & Boolean Minimization.pdf', kind: 'pdf', ref: 'PDF Library · DC-00', pages: '17 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-dc-comb',
      subjectId: 'sub-dc',
      title: 'Combinational Logic & Arithmetic Blocks',
      order: 2,
      topics: [
        {
          id: 'top-dc-comb',
          subjectId: 'sub-dc',
          chapterId: 'ch-dc-comb',
          title: 'MUX Trees, Decoders, Comparators, Adders & PLAs',
          keyFormulaLatex: 'C_{i+1} = G_i + P_i C_i, \\quad G_i = A_i B_i, \\quad P_i = A_i \\oplus B_i',
          keyFormulaCaption: 'Carry-lookahead generate/propagate fast addition law',
          summary:
            'Half/full adders & subtractors, Carry-Lookahead Adder (CLA) delay, 2ⁿ:1 MUX synthesis via Shannon expansion, decoders, priority encoders, magnitude comparators & ROM/PLA/PAL.',
          theoryOverview:
            'Combinational MSI blocks implement complex arithmetic and routing cleanly without custom random gate wiring. Ripple-carry adders suffer O(n) linear carry delay through N full-adder stages; Carry-Lookahead Adders (CLA) compute generate G_i = A_i B_i and propagate P_i = A_i ⊕ B_i in parallel to evaluate every carry bit in two gate levels.\n\nMultiplexers serve as universal programmable function generators via Shannon expansion F = A·F(1,…) + A′·F(0,…), while active-low decoders generate minterms directly. Magnitude comparators, priority encoders, and programmable logic arrays (PLA with programmable AND + OR vs PAL with fixed OR) complete standard combinational architectures.',
          keyTakeaways: [
            'Cascading M:1 MUXes to build an N:1 MUX requires ∑ ⌈N / Mⁱ⌉ units; building any 2ⁿ:1 MUX purely from 2:1 MUXes ALWAYS takes (2ⁿ − 1) units.',
            'A 2ⁿ:1 MUX with n select lines can implement ANY arbitrary (n + 1)-variable Boolean function using only 0, 1, D, and D′ at its data inputs (no extra gates needed).',
            'Carry-Lookahead C_i expression for stage i requires (i + 1)-input AND gates and an (i + 1)-input OR gate—constant 2-gate carry depth!',
          ],
          commonPitfalls: [
            'Confusing PLA (both AND array and OR array programmable) vs PAL (programmable AND, fixed OR) vs ROM (fixed AND decoder, programmable OR).',
            'Forgetting active-low enable/output bubbles on commercial decoder chips (e.g., 74LS138 outputs m_i′ so SOP requires a NAND gate, NOT an OR gate!).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-dc-c1',
              label: 'Half/full adders, subtractors & BCD adders',
              explanation:
                'Full adder outputs Sum = A ⊕ B ⊕ C_in and C_out = AB + (A ⊕ B)C_in (implementable via two half adders + one OR gate). A 2s complement adder/subtractor feeds B ⊕ M into B inputs and sets C₀ = M (M=0 adds, M=1 subtracts). BCD adders detect sum > 9 via C_out + S₃S₂ + S₃S₁ and add 0110 (6).',
              formulaLatex: 'S = A \\oplus B \\oplus C_{\\text{in}}, \\quad C_{\\text{out}} = AB + BC_{\\text{in}} + AC_{\\text{in}}',
              examTip:
                'Full adder outputs Sum and Carry are BOTH self-dual functions!',
            },
            {
              id: 'chk-dc-c2',
              label: 'Carry-Lookahead Adder (CLA) & ripple-carry delay analysis',
              explanation:
                'In a ripple-carry adder, total worst-case delay is (N − 1)τ_carry + max(τ_carry, τ_sum). In CLA, P_i = A_i ⊕ B_i (or A_i + B_i) and G_i = A_i B_i take 1 gate delay; every carry C_1…C_N computes simultaneously in 2 more SOP gate levels, followed by final XOR for S_i = P_i ⊕ C_i (total ~4 gate delays!).',
              formulaLatex: 'C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0, \\quad S_i = P_i \\oplus C_i',
              examTip:
                'When counting gate inputs in a k-bit CLA, C_k expands to k + 1 product terms, requiring k + 1 AND gates (up to k+1 inputs wide) plus one (k+1)-input OR gate.',
            },
            {
              id: 'chk-dc-c3',
              label: 'MUX synthesis via Shannon expansion, decoders & comparators',
              explanation:
                'To implement F(A,B,C,D) using an 8:1 MUX with select pins (A,B,C), group minterms into pairs {(0,1), (2,3), …, (14,15)} corresponding to I₀…I₇ and inspect residue as function of D: {neither→0, both→1, D′ only→D′, D only→D}. Similarly, active-high decoder + OR realizes SOP; active-low decoder + NAND realizes SOP.',
              formulaLatex: 'F = \\sum_{i=0}^{2^k - 1} m_i(S)\\cdot I_i',
              examTip:
                'Watch pin order on select inputs (S₂ S₁ S₀)! Swapping select variable positions permutes rows inside the implementation table!',
            },
            {
              id: 'chk-dc-c4',
              label: 'Priority encoders, parity generators & ROM/PLA/PAL structures',
              explanation:
                'A 2ⁿ-to-n priority encoder resolves simultaneous active inputs by outputting the highest-priority index plus a Valid bit V = ∑ D_i. ROM stores full 2ⁿ×m truth tables; PLA minimizes shared product terms across multiple outputs using programmable AND & OR matrices; PAL eliminates second programmable plane for higher speed.',
              formulaLatex: '\\text{ROM Size} = 2^{\\text{inputs}} \\times \\text{outputs (bits)}',
              examTip:
                'Check whether a ROM question asks for total capacity in bits vs bytes when implementing combinational multipliers (e.g., 4×4-bit multiplier needs 2⁸ × 8 = 2048 bits)!',
            },
          ],
          resources: [
            { id: 'res-dc-c1', title: 'Combinational Logic & Arithmetic.pdf', kind: 'pdf', ref: 'PDF Library · DC-02', pages: '16 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-dc-cmos',
      subjectId: 'sub-dc',
      title: 'Logic Families (CMOS, TTL, ECL) & Semiconductor Memories',
      order: 3,
      topics: [
        {
          id: 'top-dc-cmos',
          subjectId: 'sub-dc',
          chapterId: 'ch-dc-cmos',
          title: 'CMOS VTC, Noise Margins, Dynamic Power, TTL/ECL & SRAM/DRAM/Flash',
          keyFormulaLatex: 'NM_H = V_{OH} - V_{IH}, \\quad P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f',
          keyFormulaCaption: 'High noise margin and dynamic CMOS switching power',
          summary:
            'Static CMOS pull-up/pull-down synthesis, switching threshold V_M, V_IL/V_IH noise margins, dynamic & short-circuit power, transmission gates, TTL/ECL fan-out, and 6T SRAM/1T DRAM/ROM/Flash.',
          theoryOverview:
            'Hardware gates translate Boolean equations into physical transistor switches. Static CMOS pairs a PMOS pull-up network (conducting on 0s, series for OR, parallel for AND) with a dual NMOS pull-down network (conducting on 1s, series for AND, parallel for OR). Matched strength (k_p = k_n, i.e., W_p/W_n ≈ μ_n/μ_p) centers switching threshold V_M = V_DD/2 for symmetric noise margins and draws virtually zero static DC power.\n\nDynamic power P_dyn = α C_L V_DD² f dominates active CMOS energy, alongside short-circuit crossover and subthreshold leakage. Pass-transistor and CMOS transmission gates halve area for MUXes/XORs without threshold drops. Finally, 6T SRAM cross-coupled latches serve high-speed caches, whereas 1T-1C DRAM trench capacitors maximize main-memory density with periodic refresh.',
          keyTakeaways: [
            'NMOS passes a strong 0 (0 V) and a degraded weak 1 (V_DD − V_Tn); PMOS passes a strong 1 (V_DD) and a degraded weak 0 (|V_Tp|); Transmission Gate (parallel NMOS + PMOS) passes BOTH rails strongly!',
            'Noise margins: NM_H = V_OH − V_IH and NM_L = V_IL − V_OL, where V_IL and V_IH sit at the unity-slope points dV_out/dV_in = −1 on the Voltage Transfer Characteristic.',
            'Speed comparison across classic logic families: ECL (non-saturating current steering, fastest propagation delay, negative supply −5.2 V) > Schottky TTL > Static CMOS (highest noise margin, lowest static power).',
          ],
          commonPitfalls: [
            'Applying an NMOS-only pass transistor chain in series: two threshold drops do NOT stack to V_DD − 2V_T—Wait: cascading an NMOS output (V_DD−V_T) into the GATE of another NMOS drops 2V_T, whereas cascading drain-to-source stays at V_DD−V_T!',
            'Forgetting switching activity factor α (0.5 for clock, p₁·p₀ for random data, or 1 if specified per full cycle) in dynamic CMOS power P_dyn = α C_L V_DD² f.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-dc-cm1',
              label: 'Static CMOS gate synthesis, V_M threshold & V_IL / V_IH noise margins',
              explanation:
                'To build Y = f′, realize f in NMOS (AND = series, OR = parallel) and take the dual topology in PMOS (always invert output naturally!). Switching threshold V_M occurs where V_in = V_out and both transistors saturate: V_M = [V_Tn + √(k_p/k_n)(V_DD − |V_Tp|)] / [1 + √(k_p/k_n)]. Setting k_n = k_p yields V_M = V_DD/2 if V_Tn = |V_Tp|.',
              formulaLatex: 'V_M = \\frac{V_{Tn} + \\sqrt{k_p/k_n}(V_{DD} - |V_{Tp}|)}{1 + \\sqrt{k_p/k_n}}',
              examTip:
                'A standard k-input static CMOS NAND/NOR requires 2k transistors; a non-inverting AND/OR adds an inverter (+2 transistors).',
            },
            {
              id: 'chk-dc-cm2',
              label: 'Dynamic CMOS power, pass transistors & transmission gates',
              explanation:
                'Charging C_L from 0 to V_DD draws C_L V_DD² energy from V_DD—half dissipated in PMOS, half stored on C_L (then dumped to GND through NMOS on discharge). Thus every 0→1→0 full cycle dissipates C_L V_DD² at switching rate α·f. Transmission gates pair parallel NMOS (gate CLK) and PMOS (gate CLK′) as a bidirectional zero-offset switch.',
              formulaLatex: 'P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f, \\quad V_{\\text{out,NMOS pass}} = \\min(V_{in}, V_{G} - V_{Tn})',
              examTip:
                'Watch output glitch/charge-sharing in dynamic domino CMOS logic: evaluate clocks precharge output high during Φ=0 and conditionally discharge during Φ=1.',
            },
            {
              id: 'chk-dc-cm3',
              label: 'TTL, ECL, fan-out, propagation delay & wired-AND/OR',
              explanation:
                'DC Fan-Out = min(I_OH / I_IH, I_OL / I_IL). Open-collector TTL allows wired-AND by tying outputs through a shared pull-up resistor; ECL open-emitter allows wired-OR without saturating BJTs. Propagation delay t_pd = (t_PHL + t_PLH)/2 scales with C_L V_DD / I_drive; Figure of Merit Power-Delay Product PDP = P_avg · t_pd (in Joules).',
              formulaLatex: '\\text{Fan-out} = \\min\\!\\left(\\left\\lfloor\\frac{I_{OH}}{I_{IH}}\\right\\rfloor, \\left\\lfloor\\frac{I_{OL}}{I_{IL}}\\right\\rfloor\\right), \\quad \\text{PDP} = P_{\\text{avg}} \\cdot t_{pd}',
              examTip:
                'Floating TTL inputs normally behave as logic HIGH (1), whereas floating CMOS gate inputs cause undefined floating oscillation and excessive shoot-through current!',
            },
            {
              id: 'chk-dc-cm4',
              label: '6T SRAM, 1T-1C DRAM refresh, ROM, EEPROM & Flash memory',
              explanation:
                '6T SRAM stores each bit in bistable cross-coupled inverters plus two access NMOS pass transistors—fast static retention, low density. 1T-1C DRAM stores charge on a small capacitor—requires periodic sense-amplifier rewrite every ~64 ms (destructive read + leakage) and uses multiplexed row/column RAS/CAS addressing. EPROM uses UV erase; EEPROM/Flash use Fowler-Nordheim tunneling or hot-electron floating-gate storage.',
              formulaLatex: '\\text{DRAM Refresh Overhead} = \\frac{N_{\\text{rows}} \\cdot t_{\\text{cycle}}}{t_{\\text{refresh}}}',
              examTip:
                'When building an M × N memory array from smaller p × q chips, total chips = (M/p) × (N/q) using ⌈log₂(M/p)⌉ high address bits wired to an external chip-select decoder!',
            },
          ],
          resources: [
            { id: 'res-dc-cm1', title: 'CMOS Logic & Semiconductor Memories.pdf', kind: 'pdf', ref: 'PDF Library · DC-03', pages: '18 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-dc-seq',
      subjectId: 'sub-dc',
      title: 'Sequential Logic, FSMs & Static Timing',
      order: 4,
      topics: [
        {
          id: 'top-dc-logic',
          subjectId: 'sub-dc',
          chapterId: 'ch-dc-seq',
          title: 'Flip-Flops, Counters, Shift Registers, FSMs & Setup/Hold Timing',
          keyFormulaLatex: 'T_{\\text{clk}} \\ge t_{c\\text{-}q} + t_{\\text{comb,max}} + t_{\\text{setup}} - t_{\\text{skew}}',
          keyFormulaCaption: 'Setup time constraint for synchronous sequential pipelines',
          summary:
            'SR/JK/D/T flip-flops, race-around, excitation tables, asynchronous/synchronous counters, ring/Johnson counters, Mealy/Moore FSMs, and setup/hold clock-skew timing.',
          theoryOverview:
            'Sequential circuits add state memory via latches (level-sensitive) and flip-flops (edge-triggered), letting outputs depend on both present inputs and circuit history. Converting flip-flop types matches excitation tables cleanly, while asynchronous (ripple) counters trade wiring simplicity for cumulative stage propagation delay N·t_pd and transient decode glitches compared to globally clocked synchronous counters.\n\nFinite State Machines formalize control logic as Mealy (outputs depend on state + input, N states for an N-bit overlapping sequence detector) or Moore (outputs depend strictly on state, N + 1 states). Physically, timing closure enforces two strict bounds: a frequency-limiting Setup constraint and a frequency-INDEPENDENT Hold constraint.',
          keyTakeaways: [
            'A Mealy FSM responds immediately to input changes (N states for N-bit sequence detector), whereas a Moore FSM updates strictly on clock edges (N + 1 states).',
            'Hold-time violations (t_cq,min + t_comb,min < t_hold + t_skew) CANNOT be cured by slowing down the clock frequency; only adding combinational delay or lowering positive skew fixes them.',
            'An n-bit Ring counter has modulus n (n states), whereas a n-bit Johnson (twisted-ring) counter has modulus 2n (2n states) and glitch-free decoding.',
          ],
          commonPitfalls: [
            'Confusing positive vs negative clock skew: positive skew (t_clk2 − t_clk1 > 0) HELPS setup time (reduces T_min) but HURTS hold time (increases required t_comb,min)!',
            'Assuming a truncated mod-N ripple counter divides duty cycle to 50% automatically—check MSB active high vs low counts across the N valid states!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-dc-1',
              label: 'Flip-flop characteristic & excitation tables (D, T, JK, SR)',
              explanation:
                'Characteristic equations: Q⁺_D = D; Q⁺_T = T ⊕ Q; Q⁺_JK = JQ′ + K′Q; Q⁺_SR = S + R′Q (with SR=0 constraint). Excitation tables specify required inputs for a desired transition Q → Q⁺ (e.g., 0→1 needs J=1, K=X). Master-slave or edge-triggered JK flip-flops eliminate level-triggered race-around.',
              formulaLatex: 'Q^+_{JK} = J\\overline{Q} + \\overline{K}Q, \\quad Q^+_T = T \\oplus Q, \\quad Q^+_D = D',
              examTip:
                'Level-triggered JK latches suffer from race-around when J=K=1 and clock pulse width t_pw > t_pd; edge triggering eliminates it completely.',
            },
            {
              id: 'chk-dc-2',
              label: 'Mealy/Moore FSMs, shift registers & mod-N counters',
              explanation:
                'A mod-N counter requires ⌈log₂ N⌉ flip-flops and divides clock frequency f_clk by N. Ring counter with n flip-flops has modulus n; Johnson (feeding Q′_{n−1} back to D₀) has modulus 2n. For self-starting FSM or lock-up checks, trace all unused binary states to verify they eventually re-enter the main state cycle.',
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
              label: 'Clock division, frequency multiplication & LFSR sequence periods',
              explanation:
                'Feedback shift registers (LFSRs) using primitive XOR polynomials cycle through maximal (2ⁿ − 1) pseudo-random non-zero states (zero state locks up!). Cascading mod-M and mod-N counters yields total division M×N; feeding back inverted Q′ to D of a single D flip-flop builds a classic divide-by-2 circuit.',
              formulaLatex: 'N_{\\text{LFSR,max}} = 2^n - 1, \\quad f_{\\text{cascade}} = \\frac{f_{\\text{clk}}}{M \\cdot N}',
              examTip:
                'Duty cycle of a symmetric divide-by-N counter with odd N can be forced to exact 50% by ORing a shifted half-clock-delayed phase!',
            },
          ],
          resources: [
            { id: 'res-dc-1', title: 'Digital Logic & FSM Notes.pdf', kind: 'pdf', ref: 'PDF Library · DC-01', pages: '20 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-dc-conv',
      subjectId: 'sub-dc',
      title: 'Data Converters (DAC & ADC)',
      order: 5,
      topics: [
        {
          id: 'top-dc-converters',
          subjectId: 'sub-dc',
          chapterId: 'ch-dc-conv',
          title: 'Binary-Weighted & R-2R DACs, Flash, SAR, Counter & Dual-Slope ADCs',
          keyFormulaLatex: '\\text{LSB} = \\frac{V_{\\text{ref}}}{2^n}, \\quad V_{\\text{FS}} = V_{\\text{ref}}\\left(1 - \\frac{1}{2^n}\\right)',
          keyFormulaCaption: 'n-bit converter LSB step size and unipolar full-scale output',
          summary:
            'Resolution, % step size, INL/DNL monotonicity, binary-weighted vs R-2R ladder DACs, and Flash, SAR, Counter-ramp & Dual-Slope integrating ADC architectures.',
          theoryOverview:
            'Mixed-signal data converters bridge continuous analog transducers and binary processors. Digital-to-Analog Converters (DACs) scale binary bits via weighted conductances: binary-weighted resistor DACs demand impractical 2^{n−1}:1 resistor spreads at high resolution, whereas R-2R ladders achieve arbitrary n-bit precision using only TWO resistor values R and 2R.\n\nAnalog-to-Digital Converters (ADCs) trade hardware comparators against conversion latency: Flash ADCs convert in 1 clock cycle using 2ⁿ − 1 parallel comparators; Successive Approximation Register (SAR) ADCs binary-search in exactly n clock cycles using 1 comparator and 1 DAC; Counter-ramp ADCs scale as O(2ⁿ); and Dual-Slope integrating ADCs reject periodic 50/60 Hz mains noise cleanly.',
          keyTakeaways: [
            'Conversion time comparison for n bits: Flash = 1 clk (2ⁿ − 1 comparators); SAR = n clk (1 comparator); Counter = max 2ⁿ − 1 clk; Dual-Slope = max 2^{n+1} clk.',
            'SAR ADC conversion time is CONSTANT (n clock cycles) independent of input amplitude, whereas Counter-ramp ADC latency scales linearly with V_in!',
            'Dual-Slope ADC output count N₂ = N₁ (V_in / V_ref) cancels both R and C component tolerances and rejects f_hum noise if T₁ = k / f_hum!',
          ],
          commonPitfalls: [
            'Confusing Full-Scale Voltage V_FS (maximum DAC output V_ref(2ⁿ − 1)/2ⁿ) with Reference Voltage V_ref when dividing by 2ⁿ vs (2ⁿ − 1)!',
            'Miscounting comparators vs resistors in an n-bit Flash ADC: (2ⁿ − 1) comparators, 2ⁿ resistors, and a 2ⁿ-to-n priority encoder.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-dc-cv1',
              label: 'Resolution, LSB, Full-Scale Range, DNL/INL & monotonicity',
              explanation:
                'An n-bit converter resolves voltage into steps Δ = V_ref / 2ⁿ (or V_FS / (2ⁿ − 1)). Percentage resolution equals 100 / (2ⁿ − 1)%. Differential Nonlinearity DNL = (actual step / ideal LSB) − 1; guaranteeing monotonicity requires |DNL| < 1 LSB (specifically DNL > −1 LSB). Integral Nonlinearity INL measures cumulative deviation from the ideal straight transfer line.',
              formulaLatex: '\\%\\text{Res} = \\frac{100}{2^n - 1}\\%, \\quad \\text{SQNR}_{\\max} = 6.02n + 1.76\\text{ dB}',
              examTip:
                'Remember: an R-2R ladder presents constant impedance R looking into the ladder at every bit node, isolating switches cleanly!',
            },
            {
              id: 'chk-dc-cv2',
              label: 'Binary-weighted resistor & R-2R ladder DAC calculations',
              explanation:
                'For an inverting Op-Amp R-2R DAC with switches tied to V_ref (bit=1) or GND (bit=0), output equals V_out = −V_ref · (R_f / R) · (b_{n−1}/2 + b_{n−2}/4 + … + b₀/2ⁿ). Watch carefully whether switches feed an inverted ladder (current-mode R-2R) or voltage-mode R-2R with buffer follower!',
              formulaLatex: 'V_{\\text{out}} = -V_{\\text{ref}}\\left(\\frac{R_f}{R}\\right)\\sum_{k=1}^{n} \\frac{b_{n-k}}{2^k}',
              examTip:
                'To find the analog weight of ANY single MSB/LSB switch in an R-2R ladder instantly, just find its Thevenin voltage at the output pin (e.g., MSB = V_ref / 2)!',
            },
            {
              id: 'chk-dc-cv3',
              label: 'Flash, SAR, Counter-ramp & Dual-Slope integrating ADCs',
              explanation:
                'Flash ADC compares V_in simultaneously against (2ⁿ − 1) reference taps separated by 1 LSB. SAR ADC tests MSB downward one bit per clock cycle like a binary balance scale. Dual-slope integrates unknown V_in for fixed N₁ = 2ⁿ clocks (ramp slope V_in/RC), then de-integrates fixed −V_ref until zero crossing over N₂ clocks: V_in = V_ref (N₂ / N₁).',
              formulaLatex: 'T_{\\text{conv,SAR}} = n T_{\\text{clk}}, \\quad V_{in} = V_{\\text{ref}}\\frac{N_2}{N_1}\\text{ (Dual-Slope)}',
              examTip:
                'If a SAR ADC clock runs at f_clk, maximum Nyquist analog bandwidth it can sample is f_clk / (2n) (1 sample takes n clocks)!',
            },
          ],
          resources: [
            { id: 'res-dc-cv1', title: 'ADC & DAC Architectures.pdf', kind: 'pdf', ref: 'PDF Library · DC-04', pages: '12 pages' },
          ],
        },
      ],
    },
  ],
};
