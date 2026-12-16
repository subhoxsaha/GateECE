import type { Subject } from '../types';

export const SUBJECT_AC: Subject = {
  id: 'sub-ac',
  code: 'AC',
  title: 'Analog Circuits',
  examWeightPercent: 10,
  overview:
    'Analog Circuits represents ~10% of GATE ECE and bridges device physics with circuit design mastery. Progression builds from Diode Wave-Shaping & Power Supplies, through BJT/MOSFET DC Biasing, Single-Stage & Differential/Mirror Amplifiers, Frequency Response (Miller/OCTC), Negative Feedback & Sinusoidal Oscillators, Linear Op-Amp & Active Filters, to Nonlinear Schmitt Triggers, Precision Rectifiers & 555 Timers.',
  chapters: [
    {
      id: 'ch-ac-diode',
      subjectId: 'sub-ac',
      title: 'Diode Circuits & Power Supplies',
      order: 1,
      topics: [
        {
          id: 'top-ac-diode',
          subjectId: 'sub-ac',
          chapterId: 'ch-ac-diode',
          title: 'Diode Clippers, Clampers, Rectifiers & Zener Regulators',
          keyFormulaLatex: 'V_{\\text{ripple,pp}} \\approx \\frac{I_L}{f_{\\text{ripple}} C}, \\quad P_Z = V_Z I_Z',
          keyFormulaCaption: 'Capacitor-filtered rectifier peak-to-peak ripple and Zener dissipation',
          summary:
            'Piecewise-linear multi-diode analysis, half/full-wave/bridge rectifiers, PIV, capacitor filter ripple, biased clippers, DC restorers, and Zener line/load regulation.',
          theoryOverview:
            'Piecewise-linear diode models simplify nonlinear exponential junctions into ON (constant V_γ drop: 0.7 V for Si, 0.3 V Ge, or 0 V ideal) and OFF (open circuit) states. Clippers slice waveform peaks beyond reference thresholds without shifting DC offset, whereas clampers charge a series capacitor during one half-cycle to shift the entire AC waveform vertically so one extreme locks at a chosen DC level.\n\nPower supply rectifiers convert AC sinusoids into pulsating DC whose ripple amplitude scales inversely with filter capacitance C and ripple frequency (f_in for half-wave, 2f_in for full-wave). Zener shunt regulators clamp load voltage V_Z across supply V_in and load R_L variations as long as reverse Zener current stays safely inside [I_Zk, I_Z,max].',
          keyTakeaways: [
            'Full-wave center-tapped rectifier PIV is 2V_m (each diode withstands twice secondary half-winding peak), whereas a 4-diode bridge rectifier PIV is only V_m.',
            'In any multi-diode DC problem, assume ON/OFF states, solve the linear circuit, and verify I_D ≥ 0 for ON diodes and V_D < V_γ for OFF diodes.',
            'Before treating a Zener diode as regulating at V_Z, open-circuit the Zener and verify Thevenin voltage V_th > V_Z.',
          ],
          commonPitfalls: [
            'Computing output DC voltage of a capacitor-filtered rectifier as 2V_m/π instead of ≈ V_m − V_ripple/2 (2V_m/π applies only WITHOUT a filter capacitor!).',
            'Forgetting that a silicon bridge rectifier drops 2V_γ ≈ 1.4 V (two conducting diodes in series) on every half cycle.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ac-d1',
              label: 'Multi-diode state assumption & consistency check',
              explanation:
                'When two or more diodes connect to common nodes, start by identifying the diode with highest anode / lowest cathode potential most likely to conduct first. Once turned ON (with 0 or V_γ drop), clamp its node potential and re-check remaining diodes; if any supposedly ON diode yields negative forward current, invert its state and re-solve.',
              formulaLatex: '\\text{ON}: V_D = V_\\gamma,\\; I_D > 0 \\quad \\mid \\quad \\text{OFF}: I_D = 0,\\; V_D < V_\\gamma',
              examTip:
                'For piecewise transfer characteristics V_o vs V_in, solve breakpoint voltages where each diode sits right at V_D = V_γ with I_D = 0.',
            },
            {
              id: 'chk-ac-d2',
              label: 'Clippers, DC restorer clampers & rectifier PIV/ripple',
              explanation:
                'In an unbiased positive clamper (diode pointing down to ground), the capacitor charges to V_m on the positive peak, shifting V_o = V_in − V_m so its maximum clamps at 0 V (or +V_ref − V_γ with a bias battery). For capacitor-filtered rectifiers with large RC ≫ T, average DC output is V_dc ≈ V_m − I_L/(2 f_r C) where f_r = 2f for full-wave.',
              formulaLatex: 'V_{dc} \\approx V_m - \\frac{V_r}{2} = V_m - \\frac{I_L}{2 f_{\\text{ripple}} C}',
              examTip:
                'Always check the diode orientation in a clamper: diode cathode to ground clamps the positive peak at 0 V; anode to ground clamps the negative peak at 0 V.',
            },
            {
              id: 'chk-ac-d3',
              label: 'Zener voltage regulator min/max load current bounds',
              explanation:
                'Given series resistor R_s, unregulated supply V_in ∈ [V_min, V_max], and load R_L, total current I_s = (V_in − V_Z)/R_s splits into I_Z + I_L. Worst-case minimum Zener current occurs at V_in = V_min and maximum I_L (minimum R_L); worst-case maximum Zener dissipation occurs at V_in = V_max and minimum I_L (maximum R_L or open load).',
              formulaLatex: 'I_{Z,\\min} = \\frac{V_{in,\\min} - V_Z}{R_s} - I_{L,\\max} \\ge I_{Zk}, \\quad I_{Z,\\max} = \\frac{V_{in,\\max} - V_Z}{R_s} - I_{L,\\min}',
              examTip:
                'A Zener regulator fails regulation the moment V_in R_L / (R_s + R_L) drops below V_Z.',
            },
          ],
          resources: [
            { id: 'res-ac-d1', title: 'Diode Waveshaping & Rectifiers.pdf', kind: 'pdf', ref: 'PDF Library · AC-03', pages: '14 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ac-transistor-amps',
      subjectId: 'sub-ac',
      title: 'BJT & MOSFET Biasing, Single-Stage & Output Amplifiers',
      order: 2,
      topics: [
        {
          id: 'top-ac-bjt-mos',
          subjectId: 'sub-ac',
          chapterId: 'ch-ac-transistor-amps',
          title: 'DC Biasing, Small-Signal Amplifiers, Mirrors, Diff Pairs & Power Stages',
          keyFormulaLatex: 'A_{vd} = -g_m (R_D \\parallel r_o), \\quad \\text{CMRR} = \\frac{|A_{vd}|}{|A_{cm}|}',
          keyFormulaCaption: 'Differential amplifier gain and common-mode rejection ratio',
          summary:
            'BJT/MOSFET DC Q-point biasing & stability, hybrid-π small-signal models, CE/CS/CC/CD/CB/CG stages, cascodes, current mirrors, differential pairs & Class A/B/AB output stages.',
          theoryOverview:
            'Transistor amplifier analysis decouples cleanly into DC biasing (fixing stable Q-point current and confirming active/saturation mode across temperature variations) followed by linearized AC midband analysis around the Q-point. Transconductance g_m = I_C/V_T (BJT) or 2I_D/(V_GS − V_T) (MOSFET) sets gain, while Early resistance r_o = V_A/I_C or 1/(λI_D) caps maximum single-stage gain at intrinsic gain g_m r_o.\n\nAnalog IC building blocks expand single transistors into Widlar/Wilson/cascode current mirrors, active-loaded differential pairs rejecting common-mode noise, and Class B/AB push-pull emitter-follower output stages eliminating crossover deadzone distortion.',
          keyTakeaways: [
            'CE/CS amplifiers provide high inverting voltage gain; CC/CD (followers) give ~unity non-inverting gain and low R_out ≈ 1/g_m; CB/CG give low R_in ≈ 1/g_m and wide bandwidth.',
            'Including unbypassed emitter/source degeneration R_E scales effective transconductance to G_m = g_m / (1 + g_m R_E) while multiplying output impedance at collector/drain by ~(1 + g_m R_E).',
            'Differential half-circuit symmetry splits diff-mode (virtual ground at tail node) from common-mode (doubled tail resistance 2R_SS).',
          ],
          commonPitfalls: [
            'Applying small-signal active formulas when DC check reveals the BJT is saturated (V_CE < 0.2 V) or MOSFET is in triode (V_DS < V_GS − V_T)!',
            'Forgetting finite base-current error in simple BJT current mirrors: I_out / I_ref = 1 / (1 + 2/β), fixed by Wilson/buffered mirrors.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ac-1',
              label: 'DC operating point (Q-point), thermal runaway & bias stability',
              explanation:
                'For BJT voltage-divider bias, find Thevenin base voltage V_BB and resistance R_BB, solve I_B = (V_BB − 0.7)/[R_BB + (β+1)R_E], and verify V_CE > 0.2 V. Emitter resistor R_E stabilizes Q-point via negative feedback (stability factor S = ∂I_C/∂I_CO drops from β+1 toward 1). For MOSFET biasing, assume saturation, solve quadratic I_D, discard root with V_GS < V_T, and verify V_DS ≥ V_GS − V_T.',
              formulaLatex: 'g_m^{\\text{BJT}} = \\frac{I_C}{V_T}, \\quad r_\\pi = \\frac{\\beta}{g_m}, \\quad g_m^{\\text{MOS}} = \\sqrt{2\\mu_n C_{ox}\\frac{W}{L}I_D}',
              examTip:
                'In a diode-connected transistor (base-collector or gate-drain shorted), V_DS = V_GS > V_GS − V_T guarantees saturation automatically and acts as small-signal resistor ~(1/g_m)!',
            },
            {
              id: 'chk-ac-2',
              label: 'CE/CS, CC/CD, CB/CG & cascode midband small-signal analysis',
              explanation:
                'Deactivate DC supplies (V_CC → GND, current sources → open) and short coupling/bypass capacitors to draw the midband AC circuit. Looking into emitter/source (gate/base grounded) sees ~1/g_m; looking into collector/drain with source resistance R_s sees r_o(1 + g_m R_s) + R_s. Cascode stacks CS/CE beneath CG/CB to eliminate Miller feedback and boost output impedance to ~g_m2 r_o2 r_o1.',
              formulaLatex: 'R_{in,\\text{CG/CB}} \\approx \\frac{1}{g_m}, \\quad R_{\\text{out,cascode}} \\approx g_{m2} r_{o2} r_{o1}',
              examTip:
                'Using R_out and G_m separately computes ANY single-stage gain cleanly via A_v = −G_m · (R_out || R_L)!',
            },
            {
              id: 'chk-ac-3',
              label: 'Current mirrors (Simple, Wilson, Widlar) & differential pairs',
              explanation:
                'MOSFET current mirrors scale currents accurately via aspect ratios I_out / I_ref = (W/L)₂ / (W/L)₁ (assuming equal V_DS or large r_o). Widlar mirrors insert emitter/source resistor R_E to generate microamp currents cleanly without megaohm resistors. Differential pairs amplify (v₁ − v₂) by A_vd = g_m (r_on || r_op) while suppressing common-mode signals via tail R_SS.',
              formulaLatex: 'I_{\\text{out}} = I_{\\text{ref}} \\frac{(W/L)_2}{(W/L)_1}, \\quad A_{vd} = g_m (r_{on} \\parallel r_{op}), \\quad A_{cm} = -\\frac{g_m R_D}{1 + 2 g_m R_{SS}}',
              examTip:
                'A current-mirror-loaded CMOS diff pair converts differential input cleanly to single-ended output with FULL gain g_m(r_on || r_op) instead of losing half!',
            },
            {
              id: 'chk-ac-4',
              label: 'Class A, Class B & Class AB power output stages',
              explanation:
                'Resistive-loaded Class A achieves max theoretical efficiency 25% (transformer-coupled 50%). Complementary push-pull Class B achieves max efficiency π/4 ≈ 78.5% at peak swing V_p = V_CC, peaking transistor power dissipation at V_p = (2/π)V_CC! Class AB adds two forward-biased diodes between bases (or V_BE multiplier) to pass small quiescent bias and eliminate crossover dead-band.',
              formulaLatex: '\\eta_{\\max, A} = 25\\%, \\quad \\eta_{\\max, B} = \\frac{\\pi}{4} \\approx 78.5\\%, \\quad P_{D,\\max\\text{ (each)}} = \\frac{V_{CC}^2}{\\pi^2 R_L}',
              examTip:
                'Notice that maximum heat dissipation inside Class B output transistors occurs NOT at maximum output power, but at V_p = (2/π)V_CC ≈ 0.636 V_CC!',
            },
          ],
          resources: [
            { id: 'res-ac-1', title: 'Small Signal Amplifier Guide.pdf', kind: 'pdf', ref: 'PDF Library · AC-01', pages: '28 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ac-freq-fb',
      subjectId: 'sub-ac',
      title: 'Frequency Response, Negative Feedback & Oscillators',
      order: 3,
      topics: [
        {
          id: 'top-ac-freq-fb',
          subjectId: 'sub-ac',
          chapterId: 'ch-ac-freq-fb',
          title: 'BJT/MOS Frequency Response, 4 Feedback Topologies & Oscillators',
          keyFormulaLatex: 'A_{vf} = \\frac{A_v}{1 + A_v \\beta}, \\quad f_T = \\frac{g_m}{2\\pi(C_{gs}+C_{gd})}',
          keyFormulaCaption: 'Closed-loop feedback gain and unity-gain cutoff frequency',
          summary:
            'Low-frequency coupling/bypass poles, Miller & OCTC high-frequency response, RHP zero, 4 negative feedback topologies with loading, and RC/LC/Crystal oscillators.',
          theoryOverview:
            'Practical amplifiers roll off at low frequencies due to external DC-blocking coupling and bypass capacitors, and roll off at high frequencies due to internal junction and overlap capacitances (C_π/C_μ or C_gs/C_gd). The Short-Circuit Time Constant (SCTC) method estimates ω_L = ∑ 1/(R_j0 C_j), while Open-Circuit Time Constants (OCTC) and Miller theorem identify the dominant upper 3-dB pole ω_H ≈ 1/∑ R_i0 C_i.\n\nNegative feedback trades excess open-loop gain for gain desensitivity (1 + Aβ), wider bandwidth ω_H(1 + Aβ), lower harmonic distortion, and controlled input/output impedance scaling across Voltage-Series, Voltage-Shunt, Current-Series, and Current-Shunt topologies. Positive feedback tuned selectively satisfies Barkhausen’s criteria for sinusoidal oscillation.',
          keyTakeaways: [
            'Input mixing: Series mixing INCREASES R_in by (1 + Aβ); Shunt mixing DECREASES R_in by (1 + Aβ). Output sampling: Voltage (shunt) DECREASES R_out by (1 + Aβ); Current (series) INCREASES R_out by (1 + Aβ).',
            'Miller capacitance multiplies bridging C_gd (or C_μ) across an inverting gain stage to C_M = C_gd(1 + |A_v|), creating the primary bandwidth bottleneck.',
            'Barkhausen oscillation criterion requires loop gain |Aβ(jω₀)| = 1 and phase ∠Aβ(jω₀) = 0° (or 360°), started practically with |Aβ| slightly > 1.',
          ],
          commonPitfalls: [
            'Confusing Voltage vs Current sampling: always short V_o = 0 to test if feedback vanishes (Voltage/Shunt) or open-circuit output I_o = 0 (Current/Series)!',
            'Ignoring Miller loading by β-network resistors when calculating open-loop gain A of practical non-ideal feedback amplifiers.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ac-fb1',
              label: 'Low-frequency poles (SCTC) & high-frequency Miller / OCTC',
              explanation:
                'Each coupling/bypass capacitor sees resistance R_j0 (with high-frequency C’s shorted and other low-frequency C’s shorted) giving ω_L ≈ ∑ 1/(R_j0 C_j), dominated usually by the bypass capacitor C_E/C_S. At high frequency, Miller’s theorem splits C_gd into input C_gd(1 − A_v) and output C_gd(1 − 1/A_v); exact CS transfer function also carries an RHP zero at s = +g_m/C_gd.',
              formulaLatex: 'C_{M,\\text{in}} = C_{gd}(1 - A_v), \\quad \\omega_H \\approx \\frac{1}{\\sum_i R_{i0} C_i}, \\quad f_T = \\beta_0 f_\\beta',
              examTip:
                'Gain-Bandwidth Product GBW stays roughly invariant for single-pole stages: f_T ≈ g_m / [2π(C_π + C_μ)].',
            },
            {
              id: 'chk-ac-fb2',
              label: 'Four negative feedback topologies & two-port loading method',
              explanation:
                'Classify topology by mixer (Series vs Shunt) and sampler (Voltage vs Current): Voltage-Series (VCVS), Voltage-Shunt (ICVS transresistance), Current-Series (VCCS transconductance), Current-Shunt (ICCS). To include loading accurately, convert feedback network to Z (current-series), Y (voltage-shunt), h (voltage-series), or g (current-shunt) and lump R₁₁/R₂₂ into the basic amplifier.',
              formulaLatex: 'R_{if} = R_i(1 + A\\beta)^{\\pm 1}, \\quad R_{of} = R_o(1 + A\\beta)^{\\pm 1}, \\quad \\omega_{Hf} = \\omega_H(1 + A\\beta)',
              examTip:
                'Non-inverting Op-Amp = Voltage-Series; Inverting Op-Amp = Voltage-Shunt; Emitter/Source resistor degeneration = Current-Series!',
            },
            {
              id: 'chk-ac-fb3',
              label: 'RC Phase-Shift, Wien-Bridge, Hartley, Colpitts & Crystal oscillators',
              explanation:
                'RC oscillators suit audio/low frequencies: 3-section RC phase-shift requires |A_v| ≥ 29 at ω₀ = 1/(√6 RC) (or with op-amp buffer stages, ω₀ = 1/(√3 RC) / gain 8); Wien bridge runs at ω₀ = 1/(RC) with non-inverting gain 3. RF LC tanks (Hartley/Colpitts) oscillate at f₀ = 1/(2π√(L_eq C_eq)): Colpitts uses C_eq = C₁C₂/(C₁+C₂) and requires g_m R_L ≥ C₂/C₁; Crystal oscillators behave as high-Q series/parallel RLC tanks between f_s and f_p.',
              formulaLatex: 'f_{\\text{Colpitts}} = \\frac{1}{2\\pi\\sqrt{L\\frac{C_1 C_2}{C_1 + C_2}}}, \\quad f_{\\text{RC-shift}} = \\frac{1}{2\\pi\\sqrt{6}RC}',
              examTip:
                'A Quartz crystal acts INDUCTIVE only in the narrow frequency window between its series resonance ω_s and parallel anti-resonance ω_p!',
            },
          ],
          resources: [
            { id: 'res-ac-fb1', title: 'Frequency Response & Feedback.pdf', kind: 'pdf', ref: 'PDF Library · AC-01B', pages: '20 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ac-opamp',
      subjectId: 'sub-ac',
      title: 'Linear Op-Amp Circuits & Active Filters',
      order: 4,
      topics: [
        {
          id: 'top-ac-opamp',
          subjectId: 'sub-ac',
          chapterId: 'ch-ac-opamp',
          title: 'Ideal & Practical Op-Amps, Integrators & Active Filters',
          keyFormulaLatex: 'SR = \\left.\\frac{dV_o}{dt}\\right|_{\\max} = 2\\pi f_{\\max} V_p',
          keyFormulaCaption: 'Op-amp slew rate and full-power bandwidth constraint',
          summary:
            'Virtual short analysis, inverting/non-inverting/summing/difference/instrumentation amps, finite A₀ & GBW, DC offset/bias current, slew rate, and active filters.',
          theoryOverview:
            'When an Op-Amp runs under negative feedback inside linear supply rails, huge open-loop gain A₀ forces V₊ − V₋ = V_o/A₀ → 0 (the virtual short), while infinite input impedance forces I₊ = I₋ = 0. These two rules solve inverting, non-inverting, summing, weighted DAC, difference, instrumentation, practical integrator, and Sallen-Key active filter topologies cleanly.\n\nPractical Op-Amps depart from ideal behavior via finite open-loop gain A₀, constant Gain-Bandwidth Product (GBW = A_cl · f_3dB), input offset voltage V_os (amplified by noise gain 1 + R_f/R₁ even in inverting configurations!), input bias currents, and maximum output Slew Rate SR limiting large-signal sine frequency.',
          keyTakeaways: [
            'In a 3-Op-Amp instrumentation amplifier, differential gain equals (1 + 2R₁/R_G)(R₃/R₂) with huge input impedance and zero common-mode gain from stage 1.',
            'For both inverting AND non-inverting Op-Amps sharing R₁ and R_f, closed-loop bandwidth equals GBW / (1 + R_f/R₁) = β · GBW!',
            'Input offset voltage V_os always gets multiplied by NON-INVERTING noise gain (1 + R_f/R_1), whether the signal enters the inverting or non-inverting pin.',
          ],
          commonPitfalls: [
            'Computing output offset voltage of an inverting amplifier as −(R_f/R_1)V_os instead of ±(1 + R_f/R_1)V_os.',
            'Solving virtual short equations when feedback goes ONLY to the (+) terminal or when linear output exceeds ±V_sat!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ac-op1',
              label: 'Virtual short, finite gain A₀, offset & instrumentation amp',
              explanation:
                'If open-loop gain A₀ is finite, replace virtual short with V_o = A₀(V₊ − V₋) and solve KCL at the inverting terminal: ideal closed-loop gain G_ideal modifies to G_actual = G_ideal / (1 + 1/(A₀β)) where β = R₁/(R₁ + R_f). To cancel input bias current offset error, add compensating resistor R_comp = R₁ || R_f on the non-inverting input.',
              formulaLatex: 'A_{cl} = \\frac{A_{cl,\\text{ideal}}}{1 + \\frac{1}{A_0 \\beta}}, \\quad \\beta = \\frac{R_1}{R_1 + R_f}, \\quad R_{\\text{comp}} = R_1 \\parallel R_f',
              examTip:
                'Check superposed output from V_os, I_B1, I_B2 one by one; worst-case offset error adds absolute magnitudes!',
            },
            {
              id: 'chk-ac-op2',
              label: 'Slew rate, gain-bandwidth product & practical integrators',
              explanation:
                'For small signals, 3-dB closed-loop bandwidth f_3dB = GBW / (1 + R_f/R_1). For large sinusoids V_p sin(2πft), avoiding triangular slew-rate distortion requires 2πfV_p ≤ SR. An ideal inverting integrator gives V_o(s) = −V_in(s)/(sRC); adding feedback resistor R_f parallel to C prevents DC offset saturation by placing a low-frequency corner at 1/(2πR_f C).',
              formulaLatex: 'f_{3\\text{dB}} = \\beta \\cdot \\text{GBW}, \\quad f_{\\max} = \\frac{SR}{2\\pi V_p}',
              examTip:
                'Take the MINIMUM of small-signal f_3dB and full-power slew-rate frequency f_max when asked for distortion-free maximum sinusoidal frequency.',
            },
            {
              id: 'chk-ac-op3',
              label: 'Active filters (1st/2nd order Butterworth, Sallen-Key, All-Pass)',
              explanation:
                'First-order inverting active LPF puts R_f || C in feedback for DC gain −R_f/R_1 and cutoff 1/(2π R_f C). Sallen-Key 2nd-order topology achieves quality factor Q controllable by passband gain K = 1 + R_B/R_A (Butterworth maximally flat response sets Q = 1/√2 = 0.707, K = 1.586 for equal R and C). An All-Pass filter passes all magnitudes identically (|H(jω)| = 1) while shifting phase from 0° to −180° (or 180° to 0°).',
              formulaLatex: 'H_{\\text{APF}}(s) = \\frac{1 - sRC}{1 + sRC} \\implies |H(j\\omega)| = 1, \\; \\angle H(j\\omega) = -2\\tan^{-1}(\\omega RC)',
              examTip:
                'Check pole/zero placement on All-Pass filters: an RHP zero mirrored across jω with an LHP pole guarantees flat 0 dB gain at every frequency!',
            },
          ],
          resources: [
            { id: 'res-ac-2', title: 'Op-Amp & Active Filters.pdf', kind: 'pdf', ref: 'PDF Library · AC-02', pages: '17 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ac-nonlinear',
      subjectId: 'sub-ac',
      title: 'Nonlinear Op-Amp Circuits & 555 Timers',
      order: 5,
      topics: [
        {
          id: 'top-ac-nonlinear',
          subjectId: 'sub-ac',
          chapterId: 'ch-ac-nonlinear',
          title: 'Comparators, Schmitt Triggers, Multivibrators, Precision Rectifiers & 555',
          keyFormulaLatex: 'V_{\\text{hyst}} = V_{UTP} - V_{LTP}, \\quad f_{555} = \\frac{1.44}{(R_A + 2 R_B)C}',
          keyFormulaCaption: 'Schmitt trigger hysteresis width and astable 555 frequency',
          summary:
            'Zero-crossing comparators, inverting/non-inverting Schmitt triggers, astable/monostable Op-Amp & 555 timers, triangular waveform generators, and precision/log circuits.',
          theoryOverview:
            'Operating an Op-Amp open-loop or with positive feedback drives its output directly to ±V_sat rails, turning analog stages into crisp digital waveform generators and threshold detectors. Schmitt triggers introduce dual hysteresis thresholds V_UTP and V_LTP so noisy input crossings never cause multiple false switches.\n\nCoupling a Schmitt trigger with an RC relaxation network or integrator creates square-wave astable multivibrators and triangle/ramp generators. Precision rectifiers bury the 0.7 V diode drop inside an Op-Amp negative feedback loop to rectify millivolt signals accurately, while the classic 555 IC pairs dual comparators (1/3 V_CC and 2/3 V_CC), an SR flip-flop, and a discharge BJT for stable timing.',
          keyTakeaways: [
            'NEVER assume virtual short V₊ = V₋ when an Op-Amp has ONLY positive feedback or runs open-loop—V_o snaps cleanly to +V_sat or −V_sat!',
            'Inverting Schmitt trigger thresholds are ±β V_sat = ±[R₁/(R₁+R₂)]V_sat; Non-inverting Schmitt thresholds are ±(R₁/R₂)V_sat (assuming ±V_sat symmetry).',
            'Astable 555 duty cycle D = (R_A + R_B)/(R_A + 2 R_B) is ALWAYS > 50% unless a bypass diode shorts R_B during charging!',
          ],
          commonPitfalls: [
            'Swapping inverting vs non-inverting Schmitt trigger hysteresis equations: non-inverting has R₁/R₂ multiplier, whereas inverting uses resistive divider β = R₁/(R₁+R₂)!',
            'Forgetting the initial 0-to-2/3 V_CC first charge interval vs steady-state 1/3-to-2/3 V_CC oscillation interval in 555 astable pulse timing (T_high = 0.693(R_A+R_B)C steadily, first pulse is 1.1(R_A+R_B)C).',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-ac-nl1',
              label: 'Inverting & non-inverting Schmitt trigger hysteresis loops',
              explanation:
                'In an inverting Schmitt trigger (V_in → V₋, feedback divider R₁, R₂ → V₊), switching happens whenever V_in crosses V₊ = β V_o + (1−β)V_ref. Thus V_UTP = β(+V_sat) + (1−β)V_ref and V_LTP = β(−V_sat) + (1−β)V_ref, giving hysteresis ΔV = 2β V_sat. Notice the clockwise transfer loop (high for V_in < V_LTP, drops at V_UTP) vs counterclockwise loop for non-inverting.',
              formulaLatex: 'V_{UTP,LTP}^{\\text{inv}} = \\pm\\frac{R_1}{R_1+R_2}V_{\\text{sat}}, \\quad V_{UTP,LTP}^{\\text{non-inv}} = \\pm\\frac{R_1}{R_2}V_{\\text{sat}}',
              examTip:
                'Solve threshold voltages directly from KCL at the (+) node setting V₊ = V₋ right at the instant output is still clamped at +V_sat or −V_sat!',
            },
            {
              id: 'chk-ac-nl2',
              label: 'Op-amp astable/monostable multivibrators & triangle generators',
              explanation:
                'Connecting an RC timing network from output to V₋ of an inverting Schmitt trigger creates a relaxation oscillator charging exponentially between ±β V_sat with period T = 2RC ln[(1 + β)/(1 − β)]. Replacing the RC network with a Miller integrator feeds back linear ramps to produce precision symmetric square + triangular wave oscillation at f = R₂ / (4 R₁ R_i C).',
              formulaLatex: 'T_{\\text{astable}} = 2RC\\ln\\!\\left(\\frac{1 + \\beta}{1 - \\beta}\\right), \\quad f_{\\text{tri}} = \\frac{R_2}{4 R_1 R_i C}',
              examTip:
                'Check whether β = 0.462 (e.g., R₁/(R₁+R₂) = 0.462): then ln[(1+β)/(1−β)] = 1, simplifying period cleanly to T = 2RC!',
            },
            {
              id: 'chk-ac-nl3',
              label: '555 timer (astable/monostable), precision rectifiers & log/antilog',
              explanation:
                'In monostable 555 mode, a negative trigger below V_CC/3 starts capacitor charging from 0 toward V_CC until hitting 2V_CC/3, outputting pulse width T_pulse = R C ln(3) ≈ 1.1 RC. In astable mode, capacitor cycles between V_CC/3 and 2V_CC/3: T_on = 0.693(R_A + R_B)C, T_off = 0.693 R_B C. Super-diode precision rectifiers place the diode inside feedback so Op-Amp compensates V_γ/A₀ ≈ μV.',
              formulaLatex: 'T_{\\text{mono}} = 1.1 RC, \\quad T_{\\text{high}} = 0.693(R_A + R_B)C, \\quad T_{\\text{low}} = 0.693 R_B C',
              examTip:
                'In precision rectifiers, check which diode conducts when V_in > 0 vs V_in < 0 so you don’t confuse half-wave polarity or inverting gain!',
            },
          ],
          resources: [
            { id: 'res-ac-nl1', title: 'Nonlinear OpAmp & 555 Timers.pdf', kind: 'pdf', ref: 'PDF Library · AC-04', pages: '15 pages' },
          ],
        },
      ],
    },
  ],
};
