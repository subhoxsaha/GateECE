import type { Subject } from '../types';

export const SUBJECT_SIG: Subject = {
  id: 'sub-sig',
  code: 'SIG',
  title: 'Signals and Systems',
  examWeightPercent: 10,
  overview:
    'Signals and Systems constitutes around 10% of GATE ECE and connects directly to Communications, Control, and Analog Filters. Progression spans elementary continuous- and discrete-time signal operations, LTI system properties & convolution, CTFS & CTFT, DTFS, DTFT & Radix-2 DFT/FFT, Laplace and Z-transforms with Regions of Convergence (ROC), and Nyquist-Shannon sampling & reconstruction.',
  chapters: [
    {
      id: 'ch-sig-foundations',
      subjectId: 'sub-sig',
      title: 'Signal Foundations & Elementary Signals',
      order: 1,
      topics: [
        {
          id: 'top-sig-signals',
          subjectId: 'sub-sig',
          chapterId: 'ch-sig-foundations',
          title: 'Elementary Signals, Transformations, Periodicity & Energy/Power',
          keyFormulaLatex: 'x(t) = x_e(t) + x_o(t), \\quad x_e(t) = \\frac{x(t) + x(-t)}{2}',
          keyFormulaCaption: 'Even-odd orthogonal signal decomposition',
          summary:
            'Zero-to-hero signal foundations: CT/DT transformations, precedence rule, u(t)/r(t)/δ(t)/sinc, even/odd parts, periodicity & LCM, and energy vs power signals.',
          theoryOverview:
            'Every signal encodes information as a function of continuous time t or discrete index n. Manipulating x(at + b) requires strict adherence to the precedence rule: shift by b FIRST, then scale by a (or factor x(a(t + b/a)) to scale first, then shift by b/a). Symmetries split any signal uniquely into even (symmetric) and odd (antisymmetric) orthogonal components.\n\nFundamental singularity signals—Dirac impulse δ(t), unit step u(t), and ramp r(t)—differentiate and integrate cleanly into one another. Periodic sums require rational period ratios T₁/T₂ ∈ ℚ (or integer samples N = 2πk/ω₀ in discrete time!). Finally, finite-energy signals satisfy 0 < E < ∞ with P = 0, whereas infinite-duration periodic or bounded signals satisfy 0 < P < ∞ with E = ∞.',
          keyTakeaways: [
            'A discrete sinusoid cos(ω₀ n) is periodic ONLY IF ω₀ / (2π) is a rational number m/N, giving fundamental period N = smallest positive integer making k·2π/ω₀ an integer!',
            'Summing two continuous periodic signals x₁(t) + x₂(t) is periodic iff T₁ / T₂ is rational; fundamental period is LCM(T₁, T₂) = LCM(num)/GCD(den).',
            'Time-shifting and time-reversal NEVER alter a signal’s total Energy E or Average Power P; time-scaling x(at) divides Energy by |a| while leaving Average Power P unchanged!',
          ],
          commonPitfalls: [
            'Applying time-shift AFTER time-scaling inside x(at − b) by shifting by b instead of b/a—always shift first, scale second!',
            'Treating cos(2n) as periodic in discrete time: since 2/(2π) = 1/π is IRRATIONAL, cos(2n) is strictly APERIODIC!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-sig-s1',
              label: 'Time shifting, scaling, reversal & precedence rule',
              explanation:
                'To sketch y(t) = x(at + b): (Method 1) Shift x(t) by b units (left if b > 0, right if b < 0) to get w(t) = x(t + b), then compress/expand and reflect by a around t = 0. Equivalently, solve at + b = t_key to locate exact transformed endpoints directly.',
              formulaLatex: 'y(t) = x(at + b) \\implies t_{\\text{new}} = \\frac{t_{\\text{old}} - b}{a}',
              examTip:
                'Solving at + b = t_key at key breakpoints of x(t) prevents 100% of precedence sign errors under exam pressure.',
            },
            {
              id: 'chk-sig-s2',
              label: 'Even/odd decomposition & conjugate symmetry',
              explanation:
                'Every real signal decomposes into x_e(t) = [x(t) + x(−t)]/2 and x_o(t) = [x(t) − x(−t)]/2. Odd signals satisfy x_o(0) = 0 (if continuous at 0) and integrate to zero over [−a, a]. Product rules mirror sign multiplication: even×odd = odd, odd×odd = even. Total energy sums orthogonally: E_x = E_{xe} + E_{xo}.',
              formulaLatex: 'E_x = E_{x_e} + E_{x_o}, \\quad P_x = P_{x_e} + P_{x_o}',
              examTip:
                'Energy and Power of even and odd components are additive because cross-term ∫ x_e(t)x_o(t)dt vanishes identically!',
            },
            {
              id: 'chk-sig-s3',
              label: 'Unit step u(t), ramp r(t), signum sgn(t), sinc & Dirac impulse',
              explanation:
                'Relationships: du(t)/dt = δ(t), dr(t)/dt = u(t), sgn(t) = 2u(t) − 1, and discrete difference u[n] − u[n−1] = δ[n]. Note sinc(x) = sin(πx)/(πx) vanishes at nonzero integers x = ±1, ±2, … and equals 1 at x = 0. Dirac derivative doublet δ′(t) extracts negative slope: ∫ x(t)δ′(t − t₀)dt = −x′(t₀).',
              formulaLatex: 'x(t)\\delta\'(t) = x(0)\\delta\'(t) - x\'(0)\\delta(t), \\quad \\int_{-\\infty}^t \\delta(\\tau)\\,d\\tau = u(t)',
              examTip:
                'Remember that multiplication by a step u(t − t₀) gates (zeroes) the signal for t < t₀; in discrete time u[n] equals 1 at n = 0!',
            },
            {
              id: 'chk-sig-s4',
              label: 'CT/DT periodicity conditions & Energy vs Power classification',
              explanation:
                'Continuous e^{jω₀t} is always periodic with T₀ = 2π/ω₀; discrete e^{jω₀n} requires ω₀/(2π) = m/N ∈ ℚ. Finite-duration bounded signals are always Energy signals (E < ∞, P = 0); periodic signals are always Power signals (P = (1/T)∫_T |x(t)|²dt). Signals like x(t) = u(t) have P = 0.5, E = ∞; ramps have E = P = ∞ (neither).',
              formulaLatex: 'E\\big(x(at-b)\\big) = \\frac{E(x)}{|a|}, \\quad P\\big(x(at-b)\\big) = P(x)',
              examTip:
                'Average power of sum of distinct-frequency sinusoids ∑ A_k cos(ω_k t + φ_k) equals ∑ (A_k² / 2) regardless of phases!',
            },
          ],
          resources: [
            { id: 'res-sig-s1', title: 'Signal Foundations & Periodicity.pdf', kind: 'pdf', ref: 'PDF Library · SIG-00', pages: '14 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-sig-lti',
      subjectId: 'sub-sig',
      title: 'Continuous & Discrete LTI Systems',
      order: 2,
      topics: [
        {
          id: 'top-sig-lti',
          subjectId: 'sub-sig',
          chapterId: 'ch-sig-lti',
          title: 'System Properties, Impulse Response & Convolution',
          keyFormulaLatex: 'y(t) = x(t) * h(t) = \\int_{-\\infty}^{\\infty} x(\\tau)h(t - \\tau)\\,d\\tau',
          keyFormulaCaption: 'Continuous-time LTI convolution integral',
          summary:
            'Linearity, time-invariance, causality, invertibility, BIBO stability, impulse response h(t)/h[n], and graphical/analytical convolution.',
          theoryOverview:
            'When an arbitrary input passes through a Linear Time-Invariant (LTI) system, decomposing the input into shifted scaled impulses immediately yields the output as the convolution of the input with the system’s impulse response h(t) or h[n].\n\nBecause h(t) completely characterizes an LTI system, structural guarantees like memorylessness, causality, invertibility, and BIBO stability convert directly from input-output tests into clean conditions on h(t) alone.',
          keyTakeaways: [
            'Causality of an LTI system requires h(t) = 0 for all t < 0 (or h[n] = 0 for n < 0).',
            'BIBO stability of an LTI system holds iff h(t) is absolutely integrable ∫|h(t)|dt < ∞ (or ∑|h[n]| < ∞).',
            'Differentiation and time-shift properties of convolution: [x(t)*h(t)]′ = x′(t)*h(t) = x(t)*h′(t), and x(t−t₁)*h(t−t₂) = y(t−t₁−t₂).',
          ],
          commonPitfalls: [
            'Mistaking y(t) = x(t) + 5 or y(t) = |x(t)| for a linear system: both violate additivity and homogeneity (y(0) must be 0).',
            'Assuming time-reversal y(t) = x(−t) or time-scaling y(t) = x(2t) is time-invariant: both are linear but time-VARIANT.',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-sig-l1',
              label: 'Static/dynamic, linearity, time-invariance & invertibility tests',
              explanation:
                'A system is memoryless iff y(t) depends solely on instantaneous x(t); linear iff T{a x₁ + b x₂} = a T{x₁} + b T{x₂} (note zero-input must yield zero output); time-invariant iff delaying input x(t−t₀) shifts output identically to y(t−t₀); invertible iff distinct inputs yield distinct outputs.',
              formulaLatex: 'T\\{a x_1(t) + b x_2(t)\\} = a T\\{x_1(t)\\} + b T\\{x_2(t)\\}',
              examTip:
                'Nonlinear systems like y(t) = x²(t) fail both additivity and homogeneity; causal time-scalers like y(t) = x(2t) are NON-CAUSAL for t > 0 (needs future x(2t))!',
            },
            {
              id: 'chk-sig-l2',
              label: 'Causality and BIBO stability via impulse response h(t)',
              explanation:
                'For LTI systems, memorylessness means h(t) = K δ(t). Causality means h(t) = 0 for t < 0. BIBO stability holds if and only if ∫|h(t)|dt < ∞. Two LTI systems in cascade convolve h_eq = h₁ * h₂ (commutative), parallel systems add h_eq = h₁ + h₂, and an inverse system satisfies h * h_inv = δ.',
              formulaLatex: '\\text{Causal} \\iff h(t)=0 \\; (t<0), \\quad \\text{BIBO} \\iff \\int_{-\\infty}^{\\infty}|h(t)|\\,dt < \\infty',
              examTip:
                'Remember an ideal integrator h(t) = u(t) is causal and linear, yet UNSTABLE (BIBO unstable) because ∫_0^∞ |u(t)|dt = ∞.',
            },
            {
              id: 'chk-sig-l3',
              label: 'Continuous & discrete convolution + Dirac delta identities',
              explanation:
                'Dirac impulse sifting gives ∫ x(t)δ(t − t₀)dt = x(t₀) and scaling gives δ(at) = (1/|a|)δ(t). For finite discrete sequences of lengths L₁ and L₂ starting at n₁ and n₂, linear convolution y[n] = x[n]*h[n] has length L₁ + L₂ − 1 and spans [n₁ + n₂, n₁ + n₂ + L₁ + L₂ − 2]. Area under continuous convolution equals (Area of x) × (Area of h).',
              formulaLatex: '\\delta(at - b) = \\frac{1}{|a|}\\delta\\!\\left(t - \\frac{b}{a}\\right), \\quad \\text{Area}(x*h) = \\text{Area}(x)\\cdot\\text{Area}(h)',
              examTip:
                'When convolving two rectangular pulses of unequal widths W₁ and W₂, the result is a trapezoid with flat top width |W₁ − W₂| and total base width W₁ + W₂.',
            },
          ],
          resources: [
            { id: 'res-sig-1', title: 'LTI Systems & Convolution.pdf', kind: 'pdf', ref: 'PDF Library · SIG-01', pages: '19 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-sig-fourier',
      subjectId: 'sub-sig',
      title: 'Fourier Series & Transforms (CT & DT)',
      order: 3,
      topics: [
        {
          id: 'top-sig-ft',
          subjectId: 'sub-sig',
          chapterId: 'ch-sig-fourier',
          title: 'Continuous-Time Fourier Series & Fourier Transform (CTFS / CTFT)',
          keyFormulaLatex: 'X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)e^{-j\\omega t}dt',
          keyFormulaCaption: 'Continuous-Time Fourier Transform (CTFT) analysis equation',
          summary:
            'CTFS harmonics & symmetries, CTFT Dirichlet convergence, transform pairs, duality, convolution theorem, Parseval energy theorem, and frequency response H(jω).',
          theoryOverview:
            'Periodic continuous-time signals decompose into discrete harmonics at integer multiples kω₀ = 2πk/T via Continuous-Time Fourier Series (CTFS), whereas aperiodic finite-energy (and power signals via Dirac impulses) expand across a continuous spectrum via the Continuous-Time Fourier Transform (CTFT). Real-valued signals always exhibit Hermitian (conjugate) symmetry in frequency: even magnitude |X(−jω)| = |X(jω)| and odd phase ∠X(−jω) = −∠X(jω).\n\nTransform properties convert calculus operations (differentiation, integration, convolution, modulation) into elementary algebra, while Parseval’s identity preserves energy and power identically across time and frequency.',
          keyTakeaways: [
            'If x(t) is real & even, X(jω) is real & even; if x(t) is real & odd, X(jω) is purely imaginary & odd.',
            'DC value X(0) equals ∫ x(t)dt, while x(0) = (1/2π)∫ X(jω)dω — huge time-saver in GATE integrals!',
            'Gibbs phenomenon causes a fixed ~9% overshoot near jump discontinuities regardless of how many Fourier Series harmonics are summed.',
          ],
          commonPitfalls: [
            'Forgetting the 1/(2π) scaling factor in Parseval’s theorem or frequency-domain convolution when working in rad/s (ω) instead of Hz (f).',
            'Evaluating CTFT of cosine or step without remembering the 2π and π Dirac impulse factors!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ft-1',
              label: 'Definition, Dirichlet conditions & CTFT properties',
              explanation:
                'Dirichlet conditions guarantee pointwise convergence: finite maxima/minima, finite jump discontinuities per finite interval, and absolute integrability ∫|x(t)|dt < ∞. Key transform properties include time shifting x(t−t₀) ↔ e^{-jωt₀}X(jω), frequency modulation e^{jω₀t}x(t) ↔ X(j(ω−ω₀)), differentiation dⁿx/dtⁿ ↔ (jω)ⁿX(jω), and time scaling x(at) ↔ (1/|a|)X(jω/a).',
              formulaLatex: 'x(at - t_0) \\leftrightarrow \\frac{1}{|a|} e^{-j\\omega t_0/a} X\\!\\left(\\frac{j\\omega}{a}\\right)',
              examTip:
                'At a jump discontinuity, the Fourier Series / Transform converges cleanly to the midpoint [x(t₀⁺) + x(t₀⁻)] / 2.',
            },
            {
              id: 'chk-ft-2',
              label: 'Continuous-time Fourier transform & Fourier Series pairs',
              explanation:
                'CTFT arises as the period T → ∞ limit of CTFS. Essential pairs: δ(t) ↔ 1; 1 ↔ 2πδ(ω); u(t) ↔ πδ(ω) + 1/(jω); e^{-at}u(t) ↔ 1/(a+jω); rect(t/τ) ↔ τ sinc(fτ); tri(t/τ) ↔ τ sinc²(fτ); and Gaussian e^{-αt²} ↔ √(π/α)e^{-ω²/(4α)}. For CTFS, half-wave symmetry (x(t − T/2) = −x(t)) suppresses all even harmonics.',
              formulaLatex: '\\text{rect}(t/\\tau) \\leftrightarrow \\tau\\,\\text{sinc}\\!\\left(\\frac{\\omega\\tau}{2\\pi}\\right), \\quad c_k = \\frac{1}{T}\\int_T x(t)e^{-jk\\omega_0 t}dt',
              examTip:
                'Duality states that if x(t) ↔ X(jω), then X(jt) ↔ 2π x(−ω); use this to obtain sinc(Bt) ↔ rect(ω/2B) immediately.',
            },
            {
              id: 'chk-ft-3',
              label: 'Frequency-domain representation, group delay & Hilbert/filter response',
              explanation:
                'An LTI system passes eigenfunction e^{jωt} with gain |H(jω)| and phase ∠H(jω). Distortionless transmission requires constant amplitude |H(jω)| = K and linear phase ∠H(jω) = −ωτ_d, yielding constant group delay τ_g = −d∠H(ω)/dω. Ideal Hilbert transformer applies −j sgn(ω) phase shift.',
              formulaLatex: '\\tau_g(\\omega) = -\\frac{d\\angle H(j\\omega)}{d\\omega}, \\quad y_{ss}(t) = |H(j\\omega_0)|\\cos(\\omega_0 t + \\angle H(j\\omega_0))',
              examTip:
                'If input is a sum of sinusoids, evaluate |H(jω)| and ∠H(jω) separately at each input frequency ω_k!',
            },
            {
              id: 'chk-ft-4',
              label: 'Inverse Fourier transform & DC/origin shortcuts',
              explanation:
                'Inverse CTFT reconstructs x(t) = (1/2π) ∫_{-∞}^∞ X(jω)e^{jωt} dω (in Hertz f, x(t) = ∫ X(f)e^{j2πft} df without the 2π denominator). Setting ω = 0 in the forward integral gives X(0) = ∫ x(t)dt, while setting t = 0 in the inverse integral gives x(0) = (1/2π)∫ X(jω)dω.',
              formulaLatex: 'x(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} X(j\\omega)e^{j\\omega t}\\,d\\omega, \\quad \\int_{-\\infty}^{\\infty} X(j\\omega)\\,d\\omega = 2\\pi x(0)',
              examTip:
                'Whenever GATE asks to evaluate a hard improper integral ∫ sinc(at)dt or ∫ X(jω)dω, identify it as X(0) or 2π x(0) using Fourier pairs!',
            },
            {
              id: 'chk-ft-5',
              label: 'Convolution theorem (time & frequency multiplication)',
              explanation:
                'Because complex exponentials are LTI eigenfunctions, time-domain convolution y(t) = x(t)*h(t) converts to spectral multiplication Y(jω) = X(jω)H(jω). Conversely, multiplying signals in time x₁(t)x₂(t) convolves their spectra: (1/2π)[X₁(jω)*X₂(jω)], or simply X₁(f)*X₂(f) in Hertz.',
              formulaLatex: 'x(t)*h(t) \\leftrightarrow X(j\\omega)H(j\\omega), \\quad x_1(t)x_2(t) \\leftrightarrow \\frac{1}{2\\pi}[X_1(j\\omega)*X_2(j\\omega)]',
              examTip:
                'The bandwidth of product x₁(t)x₂(t) equals the SUM of their individual bandwidths B₁ + B₂ (important for sampling rate questions!).',
            },
            {
              id: 'chk-ft-6',
              label: "Parseval's theorem (CTFT energy & CTFS power)",
              explanation:
                'Parseval’s theorem expresses energy conservation across time and frequency domains: E = ∫|x(t)|²dt = (1/2π)∫|X(jω)|²dω = ∫|X(f)|²df. For periodic signals (CTFS), average power P = ∑_{k=−∞}^∞ |c_k|² = a₀² + ½∑_{k=1}^∞ (a_k² + b_k²).',
              formulaLatex: '\\int_{-\\infty}^{\\infty}|x(t)|^2dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X(j\\omega)|^2d\\omega, \\quad P = \\sum_{k=-\\infty}^{\\infty}|c_k|^2',
              examTip:
                'Always check whether the integral is written over dω (needs 1/2π) or df (no 1/2π), and watch whether the question asks for energy of x(t) or ∫|X(jω)|²dω (equals 2πE).',
            },
          ],
          resources: [
            { id: 'res-ft-1', title: 'Lecture notes.pdf', kind: 'pdf', ref: 'PDF Library · SIG-02', pages: '24 pages' },
            { id: 'res-ft-2', title: 'Reference lecture — Oppenheim Ch. 4', kind: 'lecture', ref: 'Signals & Systems 2e' },
          ],
        },
        {
          id: 'top-sig-dtft-dft',
          subjectId: 'sub-sig',
          chapterId: 'ch-sig-fourier',
          title: 'Discrete-Time Fourier (DTFS, DTFT) & DFT / FFT',
          keyFormulaLatex: 'X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x[n] e^{-j\\omega n}, \\quad X[k] = \\sum_{n=0}^{N-1} x[n] W_N^{nk}',
          keyFormulaCaption: 'Discrete-Time Fourier Transform (2π-periodic) and N-point DFT',
          summary:
            'DTFS periodic coefficients, DTFT 2π-periodicity & existence, circular convolution, N-point DFT matrix properties, zero-padding, and Radix-2 FFT butterfly complexity.',
          theoryOverview:
            'Discrete-time Fourier analysis switches duality cleanly between periodicity and discreteness: periodic sequences of period N produce discrete N-periodic DTFS coefficients a_k, while aperiodic finite-energy sequences produce a continuous, always 2π-periodic DTFT X(e^{jω}). Frequency ω = ±π corresponds to the highest oscillating discrete frequency (−1)ⁿ, while ω = 0 and 2π represent DC.\n\nPractical DSP processors sample X(e^{jω}) at N uniform bins ω_k = 2πk/N to form the N-point DFT. Multiplying two N-point DFTs computes N-point circular convolution—avoiding time-domain wraparound aliasing into linear convolution requires zero-padding both sequences to N ≥ L₁ + L₂ − 1. Radix-2 DIT/DIF FFT algorithms drop direct O(N²) multiply cost to (N/2)log₂ N.',
          keyTakeaways: [
            'Every DTFT X(e^{jω}) is strictly periodic with period 2π, and Parseval obeys ∑|x[n]|² = (1/2π)∫_{-π}^{π} |X(e^{jω})|²dω.',
            'For a real N-point sequence, DFT obeys conjugate symmetry X[N − k] = X*[k], forcing X[0] and X[N/2] (even N) to be purely real.',
            'N-point circular convolution matches linear convolution of lengths L₁ and L₂ iff N ≥ L₁ + L₂ − 1.',
          ],
          commonPitfalls: [
            'Applying Radix-2 FFT complexity formulas to arbitrary N that is not a power of 2: (N/2)log₂ N complex multiplications assumes N = 2^m.',
            'Confusing DTFT (continuous ω, sum over all n) with DFT (discrete k ∈ 0..N−1, finite sum).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-sig-dt1',
              label: 'DTFS periodic coefficients & DTFT 2π-periodicity',
              explanation:
                'Because discrete complex exponentials e^{j(ω+2π)n} ≡ e^{jωn}, discrete spectra always repeat every 2π radians. Key DTFT pairs: aⁿu[n] ↔ 1/(1 − a e^{-jω}) (|a|<1); rectangular boxcar of length M centered/causal ↔ Dirichlet sinc kernel sin(ωM/2)/sin(ω/2).',
              formulaLatex: 'a^n u[n] \\leftrightarrow \\frac{1}{1 - a e^{-j\\omega}} \\; (|a|<1), \\quad X(0) = \\sum_n x[n], \\; X(e^{j\\pi}) = \\sum_n (-1)^n x[n]',
              examTip:
                'Instant GATE check: X(1) = ∑ x[n], X(−1) = ∑ (−1)ⁿ x[n], and ∑ |x[n]|² = (1/2π)∫_{-π}^π |X(e^{jω})|²dω!',
            },
            {
              id: 'chk-sig-dt2',
              label: 'N-point DFT properties & circular convolution vs linear convolution',
              explanation:
                'DFT maps x[n] ↔ X[k] via twiddle factor W_N = e^{-j2π/N} with unitary-scaled inverse x[n] = (1/N)∑ X[k] W_N^{-nk}. Multiplying X[k]H[k] executes circular shift/wraparound modulo N. Linear convolution of lengths L₁ and L₂ yields length L₁ + L₂ − 1, so pad both vectors with zeros to N ≥ L₁ + L₂ − 1 before taking DFT.',
              formulaLatex: 'X[k]H[k] \\leftrightarrow x[n] \\circledast_N h[n], \\quad \\sum_{n=0}^{N-1}|x[n]|^2 = \\frac{1}{N}\\sum_{k=0}^{N-1}|X[k]|^2',
              examTip:
                'Notice the sum of circular convolution samples ALWAYS equals (∑ x[n]) × (∑ h[n]), just like linear convolution!',
            },
            {
              id: 'chk-sig-dt3',
              label: 'Radix-2 DIT & DIF FFT butterfly operation counts',
              explanation:
                'Direct N-point DFT requires N² complex multiplications and N(N−1) additions. Decimation-in-Time (DIT) and Decimation-in-Frequency (DIF) Radix-2 FFT factor N = 2^m into log₂ N stages of N/2 butterflies each: total (N/2)log₂ N complex multiplications (including trivial ±1/±j twiddles; non-trivial count is lower) and N log₂ N complex additions. DIT takes bit-reversed input and outputs natural order; DIF takes natural input and outputs bit-reversed order.',
              formulaLatex: '\\text{Mults} = \\frac{N}{2}\\log_2 N, \\quad \\text{Adds} = N\\log_2 N',
              examTip:
                'Remember: DIT = bit-reversed IN, natural OUT; DIF = natural IN, bit-reversed OUT.',
            },
          ],
          resources: [
            { id: 'res-sig-dt1', title: 'DTFT, DFT & FFT Architecture.pdf', kind: 'pdf', ref: 'PDF Library · SIG-02B', pages: '15 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-sig-laplace-z',
      subjectId: 'sub-sig',
      title: 'Laplace & Z-Transforms',
      order: 4,
      topics: [
        {
          id: 'top-sig-laplace-z',
          subjectId: 'sub-sig',
          chapterId: 'ch-sig-laplace-z',
          title: 'Bilateral/Unilateral Laplace & Z-Transforms, ROC & Stability',
          keyFormulaLatex: 'X(s) = \\int_{-\\infty}^{\\infty} x(t)e^{-st}dt, \\quad X(z) = \\sum_{n=-\\infty}^{\\infty} x[n]z^{-n}',
          keyFormulaCaption: 'Bilateral Laplace and Z-transform definitions',
          summary:
            'Region of Convergence (ROC) geometry, pole-zero stability & causality, Initial & Final Value Theorems, unilateral transforms with initial conditions, and LCCDEs.',
          theoryOverview:
            'Laplace and Z-transforms generalize Fourier analysis to unstable and exponentially growing signals using complex frequency variables s = σ + jω and z = re^{jω}. The imaginary axis s = jω maps onto the unit circle |z| = 1 via z = e^{sT_s}, mapping left-half plane Re(s) < 0 strictly inside |z| < 1. Because causal right-sided and anti-causal left-sided sequences can yield identical rational fractions, specifying the Region of Convergence (ROC) is mandatory to invert uniquely.\n\nUnilateral transforms integrate from t = 0⁻ (or sum from n = 0), naturally embedding initial conditions y(0⁻), y′(0⁻), y[−1], y[−2] directly into differential and difference equations.',
          keyTakeaways: [
            'An LTI system is both causal and BIBO stable iff all poles lie strictly in the left-half s-plane (Re(s) < 0) or strictly inside the unit circle (|z| < 1).',
            'Final Value Theorem holds ONLY if all poles of sX(s) lie strictly in Re(s) < 0 (or all poles of (1−z⁻¹)X(z) lie strictly inside |z| < 1).',
            'The ROC of a rational transform never contains any poles, is always connected (a single strip or ring), and cannot contain breaks.',
          ],
          commonPitfalls: [
            'Applying Final Value Theorem blindly to oscillating poles on the jω-axis (e.g., X(s) = ω/(s² + ω²)): FVT gives 0, which is WRONG because sin(ωt) has no limit!',
            'Forgetting to account for z^{-k} delay initial conditions properly in unilateral Z-transforms: Z⁺{x[n−1]} = z⁻¹X⁺(z) + x[−1].',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-lz-1',
              label: 'ROC properties for causal, anti-causal & two-sided signals',
              explanation:
                'ROC consists of vertical strips in the s-plane or concentric rings in the z-plane. Right-sided sequences have ROC outward from the rightmost/outermost pole (Re(s) > σ_max or |z| > r_max); left-sided sequences have ROC inward (Re(s) < σ_min or |z| < r_min); finite-duration sequences have ROC equal to the entire plane (except possibly 0 or ∞).',
              formulaLatex: '\\text{BIBO Stable} \\iff j\\omega\\text{-axis} \\subset \\text{ROC}_s \\quad \\text{or} \\quad |z|=1 \\subset \\text{ROC}_z',
              examTip:
                'If a system is given as both stable and anti-causal, all of its poles must lie in the RHP (Re(s) > 0) or outside |z| > 1!',
            },
            {
              id: 'chk-lz-2',
              label: 'Initial and final value theorems (Laplace & Z)',
              explanation:
                'For causal signals containing no impulses or higher-order singularities at t = 0: x(0⁺) = lim_{s→∞} sX(s) and x(∞) = lim_{s→0} sX(s) provided sX(s) is analytic in Re(s) ≥ 0. In discrete time: x[0] = lim_{z→∞} X(z) and x[∞] = lim_{z→1} (1 − z⁻¹)X(z) provided all poles of (1−z⁻¹)X(z) satisfy |z| < 1.',
              formulaLatex: 'x(0^+) = \\lim_{s\\to\\infty} sX(s), \\quad x(\\infty) = \\lim_{s\\to 0} sX(s), \\quad x[\\infty] = \\lim_{z\\to 1}(1-z^{-1})X(z)',
              examTip:
                'When X(s) is improper (degree of numerator ≥ denominator), perform polynomial long division before applying Initial Value Theorem.',
            },
            {
              id: 'chk-lz-3',
              label: 'Unilateral transforms, s-to-z mapping & LCCDEs',
              explanation:
                'Linear constant-coefficient differential/difference equations solve zero-input (initial conditions) + zero-state (external input) components effortlessly via unilateral Laplace/Z transforms. Differentiation rule: L⁺{y′} = sY⁺(s) − y(0⁻). Time shift rule: Z⁺{y[n−1]} = z⁻¹Y⁺(z) + y[−1], Z⁺{y[n−2]} = z⁻²Y⁺(z) + z⁻¹y[−1] + y[−2].',
              formulaLatex: '\\mathcal{Z}^+\\{y[n-1]\\} = z^{-1}Y^+(z) + y[-1], \\quad \\mathcal{L}^+\\{y\'(t)\\} = sY^+(s) - y(0^-)',
              examTip:
                'In unilateral transforms, impulse δ(t) is included in the [0⁻, ∞) integration interval, so L⁺{δ(t)} = 1!',
            },
          ],
          resources: [
            { id: 'res-lz-1', title: 'ROC & Transform Pairs.pdf', kind: 'pdf', ref: 'PDF Library · SIG-03', pages: '15 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-sig-sampling',
      subjectId: 'sub-sig',
      title: 'Sampling & Reconstruction',
      order: 5,
      topics: [
        {
          id: 'top-sig-sampling',
          subjectId: 'sub-sig',
          chapterId: 'ch-sig-sampling',
          title: 'Nyquist-Shannon Theorem, Aliasing, Reconstruction & Bandpass Sampling',
          keyFormulaLatex: 'f_s \\ge 2 f_{\\max}, \\quad X_s(j\\omega) = \\frac{1}{T_s} \\sum_{k=-\\infty}^{\\infty} X\\!\\left(j(\\omega - k\\omega_s)\\right)',
          keyFormulaCaption: 'Nyquist sampling criterion and spectral impulse replication',
          summary:
            'Impulse-train sampling, spectral aliasing & folding frequency, ideal sinc vs zero-order hold (ZOH) reconstruction, and bandpass sampling bounds.',
          theoryOverview:
            'The Nyquist-Shannon Sampling Theorem forms the bridge between physical analog reality and digital computers. Multiplying a continuous-time bandlimited signal x(t) by a periodic impulse train ∑ δ(t − nT_s) replicates its Fourier spectrum X(f) every f_s = 1/T_s Hz, scaled by 1/T_s. Provided f_s > 2f_max (strict inequality for signals containing impulses/tones at f_max), adjacent replicas stay disjoint and an ideal low-pass filter of gain T_s and cutoff f_s/2 recovers x(t) losslessly.\n\nWhen f_s < 2f_max, high-frequency spectral tails fold back below f_s/2 as irremovable aliases. Practical DACs approximate ideal sinc interpolation using a Zero-Order Hold (staircase) producing a sinc(f T_s) aperture roll-off, while bandpass signals spanning [f_L, f_H] can sample efficiently far below 2f_H using integer harmonic spacing.',
          keyTakeaways: [
            'Nyquist rate of a real low-pass signal with highest frequency f_m is 2f_m Hz; Nyquist interval is 1/(2f_m) seconds.',
            'Bandpass signals spanning [f_L, f_H] with bandwidth B = f_H − f_L allow minimum sampling frequency f_s,min = 2 f_H / ⌊f_H / B⌋.',
            'Undersampling tone f₀ at rate f_s creates apparent aliased frequency f_alias = |f₀ − round(f₀/f_s)·f_s| ∈ [0, f_s/2].',
          ],
          commonPitfalls: [
            'Computing Nyquist rate for bandpass signals as 2(f_H − f_L) blindly—that only works when f_H is an EXACT integer multiple of bandwidth B = f_H − f_L!',
            'Forgetting phase sign flip in aliasing when nearest integer multiple k·f_s lies ABOVE f₀ (cosine stays positive cos, sine flips sign!).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-sig-sm1',
              label: 'Impulse sampling, Nyquist rate & composite signal bandwidths',
              explanation:
                'Adding signals sums spectral support without expanding max frequency: Nyquist rate of x₁ + x₂ is 2·max(f_m1, f_m2). Multiplying signals convolves spectra, ADDING bandwidths: Nyquist rate of x₁(t)x₂(t) is 2(f_m1 + f_m2). Convolving signals multiplies spectra, taking the INTERSECTION (minimum) of bandwidths!',
              formulaLatex: 'f_{\\text{Nyq}}(x_1 x_2) = 2(f_{m1} + f_{m2}), \\quad f_{\\text{Nyq}}(x_1 * x_2) = 2\\min(f_{m1}, f_{m2})',
              examTip:
                'Squaring a signal x²(t) doubles its bandwidth (doubles its Nyquist rate), whereas passing through a derivative dx/dt does NOT change its bandwidth!',
            },
            {
              id: 'chk-sig-sm2',
              label: 'Aliasing folding & zero-order hold (ZOH) aperture effect',
              explanation:
                'A Zero-Order Hold (ZOH) convolves impulse samples with rectangular pulse rect((t − T_s/2)/T_s), filtering replicas via H_ZOH(f) = T_s sinc(f T_s) e^{-jπfT_s}. This introduces magnitude droop toward f_s/2 (~3.92 dB attenuation at Nyquist) and constant T_s/2 group delay.',
              formulaLatex: '|H_{\\text{ZOH}}(f)| = T_s \\left|\\text{sinc}(f T_s)\\right|, \\quad \\text{Droop at }\\frac{f_s}{2} = \\frac{2}{\\pi} \\approx -3.92\\text{ dB}',
              examTip:
                'In CT processing via DT (C/D → H_d(e^{jΩ}) → D/C), normalized DT frequency maps cleanly via Ω = ω T_s for |ω| < π/T_s.',
            },
            {
              id: 'chk-sig-sm3',
              label: 'Bandpass sampling windows & non-destructive replica gaps',
              explanation:
                'To pack shifted positive and negative spectral copies cleanly between 0 and f_L without overlap, integer k must satisfy 2f_H / k ≤ f_s ≤ 2f_L / (k − 1) for 1 ≤ k ≤ ⌊f_H / B⌋. The smallest possible f_s occurs at largest integer k = ⌊f_H / B⌋.',
              formulaLatex: '\\frac{2 f_H}{k} \\le f_s \\le \\frac{2 f_L}{k - 1}, \\quad k_{\\max} = \\left\\lfloor \\frac{f_H}{f_H - f_L} \\right\\rfloor',
              examTip:
                'Notice that sampling a bandpass signal faster than f_s,min can STILL cause aliasing if f_s falls inside a forbidden gap between allowed k-intervals!',
            },
          ],
          resources: [
            { id: 'res-sig-sm1', title: 'Sampling & Reconstruction Guide.pdf', kind: 'pdf', ref: 'PDF Library · SIG-04', pages: '13 pages' },
          ],
        },
      ],
    },
  ],
};
