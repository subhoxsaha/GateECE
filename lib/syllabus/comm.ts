import type { Subject } from '../types';

export const SUBJECT_COMM: Subject = {
  id: 'sub-comm',
  code: 'COMM',
  title: 'Communications',
  examWeightPercent: 10,
  overview:
    'Communications represents ~10% of GATE ECE marks and blends stochastic signal analysis with end-to-end link engineering. Built sequentially from Random Processes & Thermal Noise, Analog Modulation & Superheterodyne Receivers, PCM, Companding & Nyquist Baseband ISI, through Matched Filtering, Passband Digital Constellations & BER, up to Information Theory, Shannon Capacity & Error-Control Coding.',
  chapters: [
    {
      id: 'ch-comm-rp',
      subjectId: 'sub-comm',
      title: 'Random Processes & Noise Foundations',
      order: 1,
      topics: [
        {
          id: 'top-comm-rp',
          subjectId: 'sub-comm',
          chapterId: 'ch-comm-rp',
          title: 'SSS/WSS Processes, Autocorrelation, Wiener-Khinchin PSD & LTI Noise',
          keyFormulaLatex: 'S_X(f) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j2\\pi f\\tau}\\,d\\tau, \\quad S_Y(f) = |H(f)|^2 S_X(f)',
          keyFormulaCaption: 'Wiener-Khinchin theorem and LTI power spectral density shaping',
          summary:
            'Zero-to-hero stochastic foundations: ensemble vs time averages, SSS vs WSS, ergodicity, R_X(τ) properties, PSD S_X(f), LTI noise power & narrowband thermal noise.',
          theoryOverview:
            'Real communication signals and channel thermal noise evolve unpredictably over time and are modeled as random processes X(t). While Strict-Sense Stationarity (SSS) demands full joint distribution invariance under arbitrary time shifts, engineering analysis relies on Wide-Sense Stationarity (WSS): constant mean μ_X and lag-only autocorrelation R_X(t₁, t₂) = R_X(τ). Ergodic processes equate ensemble expectations to long-term single-realization time averages.\n\nBy the Wiener-Khinchin theorem, autocorrelation R_X(τ) and Power Spectral Density S_X(f) form an exact Fourier transform pair. Passing WSS noise through any LTI receiver filter H(f) scales mean by H(0) and shapes output spectrum cleanly as S_Y(f) = |H(f)|² S_X(f), letting you compute exact output noise variance E[Y²] − μ_Y².',
          keyTakeaways: [
            'Autocorrelation R_X(τ) is always real, even, maximized at the origin R_X(0) = E[X²] = μ_X² + σ_X², and obeys lim_{τ→∞} R_X(τ) = μ_X² (absent periodic terms).',
            'If a random sinusoid X(t) = A cos(2π f_c t + Θ) has uniform phase Θ ~ U(0, 2π), it is WSS with R_X(τ) = (A²/2)cos(2π f_c τ) and E[X] = 0.',
            'Two-sided white AWGN has flat PSD S_n(f) = N₀/2 across (−∞, ∞); passing it through an ideal BPF of bandwidth B outputs total noise power 2 · B · (N₀/2) = N₀ B!',
          ],
          commonPitfalls: [
            'Forgetting the DC impulse μ_X² δ(f) in S_X(f) when a WSS process has non-zero mean μ_X!',
            'Confusing one-sided PSD N₀ (kT F) with two-sided PSD N₀/2: always check whether integrals span [0, ∞) or (−∞, ∞).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-cm-rp1',
              label: 'SSS, WSS, ergodicity & autocorrelation R_X(τ) properties',
              explanation:
                'Every SSS finite-variance process is WSS; Gaussian processes that are WSS are automatically SSS! Properties of R_X(τ): R_X(0) = total average power; R_X(−τ) = R_X(τ); |R_X(τ)| ≤ R_X(0); R_X(0) − R_X(∞) = variance σ_X². Cross-correlation satisfies R_XY(τ) = R_YX(−τ) and |R_XY(τ)| ≤ √(R_X(0)R_Y(0)).',
              formulaLatex: 'R_X(0) = E[X^2] = \\mu_X^2 + \\sigma_X^2, \\quad |R_X(\\tau)| \\le R_X(0)',
              examTip:
                'Given R_X(τ) = 4 + 9e^{−2|τ|}, read DC power immediately as μ_X² = 4 (so |μ_X| = 2) and AC variance as σ_X² = 9 (total power 13)!',
            },
            {
              id: 'chk-cm-rp2',
              label: 'Wiener-Khinchin PSD & LTI filtering of WSS random signals',
              explanation:
                'PSD S_X(f) ≥ 0 is real and even for real X(t), satisfying ∫_{-∞}^∞ S_X(f)df = R_X(0). Through LTI system h(t) ↔ H(f): output mean μ_Y = μ_X H(0), output autocorrelation R_Y(τ) = R_X(τ)*h(τ)*h(−τ), and output PSD S_Y(f) = |H(f)|² S_X(f). Note differentiation scales PSD by (2πf)² = ω².',
              formulaLatex: '\\mu_Y = \\mu_X H(0), \\quad S_Y(f) = |H(f)|^2 S_X(f), \\quad E[Y^2] = \\int_{-\\infty}^{\\infty} |H(f)|^2 S_X(f)\\,df',
              examTip:
                'Equivalent Noise Bandwidth B_N of a non-ideal filter H(f) equals ∫_0^∞ |H(f)|² df / |H_max|²; for a 1st-order RC LPF (f_3dB = 1/2πRC), B_N = (π/2) f_3dB = 1/(4RC)!',
            },
            {
              id: 'chk-cm-rp3',
              label: 'White noise, Friis noise figure & narrowband I/Q representation',
              explanation:
                'Bandpass thermal noise n(t) = n_I(t)cos(2π f_c t) − n_Q(t)sin(2π f_c t) decomposes into baseband quadrature components n_I(t), n_Q(t) having IDENTICAL variance E[n_I²] = E[n_Q²] = E[n²] = N₀ B and orthogonal cross-correlation at τ = 0. In a cascaded receiver chain, Friis formula F_total = F₁ + (F₂−1)/G₁ + (F₃−1)/(G₁G₂) makes the first LNA stage dominate overall noise figure.',
              formulaLatex: 'F_{\\text{total}} = F_1 + \\frac{F_2 - 1}{G_1} + \\frac{F_3 - 1}{G_1 G_2}, \\quad \\sigma_{n_I}^2 = \\sigma_{n_Q}^2 = \\sigma_n^2',
              examTip:
                'Always convert gain G and noise figure F from decibels (dB) back into LINEAR ratios before plugging into Friis noise-figure formula!',
            },
          ],
          resources: [
            { id: 'res-cm-rp1', title: 'Random Processes & LTI Noise.pdf', kind: 'pdf', ref: 'PDF Library · COMM-00', pages: '16 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-comm-analog',
      subjectId: 'sub-comm',
      title: 'Analog Modulation & Receivers',
      order: 2,
      topics: [
        {
          id: 'top-comm-analog',
          subjectId: 'sub-comm',
          chapterId: 'ch-comm-analog',
          title: 'AM, DSB-SC, SSB, VSB, FM/PM, Pre-Emphasis & Superheterodyne',
          keyFormulaLatex: 'BW_{FM} = 2(\\Delta f + f_m), \\quad P_t = P_c\\left(1 + \\frac{\\mu^2}{2}\\right)',
          keyFormulaCaption: 'Carson FM bandwidth rule and single-tone AM total transmitted power',
          summary:
            'Conventional AM, DSB-SC, SSB Hilbert phase-shift, VSB, Costas/envelope detectors, FM/PM Carson bandwidth, superheterodyne image rejection & receiver SNR figure of merit.',
          theoryOverview:
            'Analog modulation shifts low-frequency baseband speech/video spectra onto high-frequency RF carriers. Full-carrier AM keeps envelope reconstruction cheap via diode detectors while capping power efficiency at 33.3% (for single-tone μ = 1); DSB-SC suppresses carrier for 100% power efficiency; SSB eliminates a redundant sideband via Hilbert transform m̂(t) to halve transmission bandwidth; VSB carves a smooth transition around f_c for television.\n\nAngle modulation (FM/PM) keeps constant carrier envelope and spreads sidebands across Carson bandwidth 2(Δf + f_m), gaining quadratic Figure-of-Merit SNR improvement 1.5β² (augmented further by high-frequency Pre-Emphasis / De-Emphasis). Superheterodyne receivers tune incoming f_s down to fixed IF f_IF, trading front-end RF selectivity against image interference at f_s ± 2 f_IF.',
          keyTakeaways: [
            'Baseband SNR Figure of Merit γ = (SNR_out / SNR_in): DSB-SC = 1, SSB = 1, AM = μ²/(2 + μ²), Wideband FM = (3/2)β² (1.5β²).',
            'In AM with multi-tone modulating sinusoids, effective modulation index is μ_eff = √(μ₁² + μ₂² + …) and must stay ≤ 1 to avoid overmodulation envelope distortion.',
            'Superheterodyne high-side LO tunes f_LO = f_s + f_IF, putting the unwanted image frequency at f_im = f_s + 2 f_IF.',
          ],
          commonPitfalls: [
            'Confusing FM (Δf = k_f m_max / 2π independent of modulating frequency f_m) with PM (Δf = k_p f_m m_max proportional to f_m).',
            'Assuming SSB demodulation requires exact carrier frequency + phase synchronization ONLY for DSB-SC—BOTH DSB-SC and SSB need coherent local oscillator synchronization!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-cm-a1',
              label: 'AM, DSB-SC, SSB, VSB modulation efficiency & Hilbert transform',
              explanation:
                'Single-tone AM P_t = P_c(1 + μ²/2) places μ²P_c/4 in USB and μ²P_c/4 in LSB; efficiency η = μ²/(2 + μ²). Note current ratio I_t/I_c = √(1 + μ²/2). SSB suppresses one sideband via s_SSB = A_c[m(t)cos ω_c t ∓ m̂(t)sin ω_c t] where H_Hilbert(f) = −j sgn(f). VSB filters so H_VSB(f_c + f) + H_VSB(f_c − f) sums to flat gain across baseband.',
              formulaLatex: 'P_t = P_c\\left(1 + \\frac{\\mu_{\\text{eff}}^2}{2}\\right), \\quad \\gamma_{AM} = \\frac{\\mu^2}{2 + \\mu^2}, \\quad \\gamma_{DSB/SSB} = 1',
              examTip:
                'In AM envelope detection, RC time constant must satisfy 1/f_c ≪ RC ≪ 1/(2π f_m √(1/μ² − 1)) to avoid diagonal clipping.',
            },
            {
              id: 'chk-cm-a2',
              label: 'FM/PM deviation, NBFM/WBFM Bessel tones & Carson bandwidth',
              explanation:
                'Instantaneous frequency deviation Δf = k_f A_m / (2π) yields FM index β = Δf / f_m. Narrowband FM (β ≪ 1) resembles AM except quadrature carrier/sideband sign flips (BW = 2f_m). Wideband FM decomposes into infinite Bessel tones J_n(β) with significant power contained inside Carson BW = 2(Δf + f_m) = 2(β + 1)f_m; deviation ratio D = Δf / f_m,max.',
              formulaLatex: 'BW_{FM} = 2(\\Delta f + f_m), \\quad s_{WBFM}(t) = A_c\\sum_{n=-\\infty}^{\\infty} J_n(\\beta)\\cos((\\omega_c + n\\omega_m)t)',
              examTip:
                'Doubling modulating amplitude A_m doubles Δf in BOTH FM and PM; doubling modulating frequency f_m leaves Δf unchanged in FM (halving β) but doubles Δf in PM!',
            },
            {
              id: 'chk-cm-a3',
              label: 'Pre-emphasis/de-emphasis, FM threshold & superheterodyne image',
              explanation:
                'Discriminator demodulation in FM converts flat RF noise into parabolic output PSD S_no(f) ∝ f² inside [−B_m, B_m]; pre-emphasis boosts high message frequencies prior to FM while matching de-emphasis attenuates noise back at the receiver. Below FM threshold SNR, click noise degrades output abruptly. Superheterodyne receivers reject image f_im = f_s + 2f_IF via tunable RF preselector filter.',
              formulaLatex: 'f_{im} = f_s + 2 f_{IF}\\text{ (high-side LO)}, \\quad \\text{Image Rejection Ratio} \\propto Q\\!\\left(\\frac{f_{im}}{f_s} - \\frac{f_s}{f_{im}}\\right)',
              examTip:
                'Watch carrier frequency vs IF tuning traps: if LO sits BELOW signal (low-side injection f_LO = f_s − f_IF), image shifts down to f_s − 2 f_IF!',
            },
          ],
          resources: [
            { id: 'res-cm-a1', title: 'Analog Modulation & Receivers.pdf', kind: 'pdf', ref: 'PDF Library · COMM-02', pages: '18 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-comm-pcm-isi',
      subjectId: 'sub-comm',
      title: 'PCM, Companding, DM & Baseband ISI',
      order: 3,
      topics: [
        {
          id: 'top-comm-pcm-isi',
          subjectId: 'sub-comm',
          chapterId: 'ch-comm-pcm-isi',
          title: 'Uniform/Non-Uniform PCM, TDM, DPCM/DM, Line Codes & Nyquist ISI',
          keyFormulaLatex: 'SQNR_{\\text{dB}} = 6.02n + 1.76\\text{ (full-scale sine)}, \\quad B_{RC} = \\frac{R_s}{2}(1 + \\alpha)',
          keyFormulaCaption: 'Full-scale sinusoidal PCM SQNR and raised-cosine Nyquist bandwidth',
          summary:
            'Uniform quantization noise Δ²/12, μ-law/A-law companding, TDM frame rates, DPCM & Delta Modulation slope overload, NRZ/RZ/Manchester/AMI PSDs, and raised-cosine zero-ISI.',
          theoryOverview:
            'Digital baseband transmission converts analog waveforms via sampling, quantization, and binary encoding (PCM). Uniform L = 2ⁿ level quantizers spanning 2m_p exhibit step Δ = 2m_p/2ⁿ and uniform error variance Δ²/12, giving SQNR = 6.02n + 1.76 dB for full-scale sinusoids (+6 dB per added bit). Logarithmic companding (μ-law, A-law) boosts faint signals’ SQNR across wide dynamic speech ranges, while Delta Modulation encodes 1-bit sample differences subject to slope-overload and granular noise bounds.\n\nTransmitting high-speed PCM pulses over bandlimited channels spreads pulses across neighboring bit slots (Inter-Symbol Interference, ISI). Nyquist’s first criterion guarantees zero ISI at sample instants using minimum sinc bandwidth R_s/2 Hz, relaxed physically via raised-cosine filters of bandwidth (R_s/2)(1 + α).',
          keyTakeaways: [
            'Every +1 extra bit in uniform PCM increases full-scale sinusoidal SQNR by +6.02 dB while raising transmitted bit rate R_b = n f_s.',
            'Delta Modulation prevents slope overload iff Δ · f_s ≥ $|dm(t)/dt|_{\\max}$ (for sine A_m sin 2πf_m t, Δ · f_s ≥ 2π f_m A_m); note DM also avoids PCM framing sync overhead!',
            'Minimum zero-ISI baseband bandwidth at symbol rate R_s is R_s/2 Hz (2 symbols/s/Hz); with roll-off factor α ∈ [0,1], baseband BW = (R_s/2)(1 + α) and passband RF BW = R_s(1 + α).',
          ],
          commonPitfalls: [
            'Using SQNR = 6.02n + 1.76 dB blindly when signal amplitude is NOT full scale or signal is uniformly/triangularly distributed (for uniform peak-to-peak signal, SQNR = 6.02n dB; for sine at crest factor 2, subtract 3 dB)!',
            'Confusing bit rate R_b with symbol baud rate R_s = R_b / log₂(M) when computing M-ary raised-cosine bandwidth!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-cm-pc1',
              label: 'Uniform PCM quantization, μ/A-law companding & TDM framing',
              explanation:
                'Quantizer step size Δ = (V_max − V_min) / L produces quantization noise power N_q = Δ²/12 (assuming uniform error distribution inside [−Δ/2, +Δ/2]). Peak SNR for non-sinusoidal waveforms computes directly via P_sig / (Δ²/12). Time-Division Multiplexing (TDM) interleaves k sampled channels plus framing bits at composite rate R_total = (k·n + sync) f_s.',
              formulaLatex: 'N_q = \\frac{\\Delta^2}{12}, \\quad \\Delta = \\frac{2 m_p}{2^n}, \\quad R_b = n f_s',
              examTip:
                'Remember: if a signal of bandwidth W is sampled at 20% above Nyquist (1.2 × 2W) and quantized to 256 levels (n = 8 bits), minimum baseband binary PCM bandwidth is R_b / 2 = ½(8 · 2.4W)!',
            },
            {
              id: 'chk-cm-pc2',
              label: 'DPCM & Delta Modulation (slope overload vs granular noise)',
              explanation:
                'Differential PCM quantizes prediction error e[n] = x[n] − x̂[n] using fewer bits due to adjacent sample correlation. Delta Modulation tracks signal slope using 1-bit steps ±Δ every T_s = 1/f_s: too small Δ f_s causes slope-overload lag on steep segments; too large Δ causes excessive step-wise granular noise on flat segments. Adaptive DM adjusts Δ dynamically.',
              formulaLatex: '\\text{No slope overload} \\iff \\Delta f_s \\ge \\left|\\frac{dm(t)}{dt}\\right|_{\\max} = 2\\pi f_m A_m',
              examTip:
                'For maximum output SNR without slope overload on sinusoid f_m in DM, max distortionless amplitude is A_m,max = Δ f_s / (2π f_m).',
            },
            {
              id: 'chk-cm-pc3',
              label: 'Line codes (NRZ, RZ, Manchester, AMI) & Nyquist raised-cosine ISI',
              explanation:
                'Unipolar NRZ carries DC component (unsuited for AC-coupled links); Polar NRZ removes DC for equiprobable bits (null at R_b); Manchester (split-phase) puts zero DC and guarantees mid-bit clock recovery edge (BW 2 R_b); Bipolar AMI alternates ±1 pulses so long 0-runs stay problematic unless HDB3/B8ZS scrambles zeros, while achieving zero DC and single-error monitoring.',
              formulaLatex: 'B_{\\text{RC,baseband}} = \\frac{R_s}{2}(1 + \\alpha), \\quad B_{\\text{RC,passband}} = R_s(1 + \\alpha)',
              examTip:
                'Maximum data rate through an ideal Nyquist baseband brick-wall channel of bandwidth W Hz using M-level PAM equals 2 W log₂ M bps!',
            },
          ],
          resources: [
            { id: 'res-cm-pc1', title: 'PCM, DM & Baseband ISI.pdf', kind: 'pdf', ref: 'PDF Library · COMM-03', pages: '17 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-comm-digital',
      subjectId: 'sub-comm',
      title: 'Passband Digital Modulation & Matched Filter',
      order: 4,
      topics: [
        {
          id: 'top-comm-rand',
          subjectId: 'sub-comm',
          chapterId: 'ch-comm-digital',
          title: 'Matched Filter, ML/MAP Detection & BPSK/QPSK/QAM/FSK BER',
          keyFormulaLatex: '\\left(\\frac{S}{N}\\right)_{\\max} = \\frac{2 E_s}{N_0}, \\quad P_e = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)',
          keyFormulaCaption: 'Matched filter peak SNR and BPSK AWGN bit error probability',
          summary:
            'Matched filter impulse response & correlation receiver, Gram-Schmidt signal space, ML/MAP unequal-prior thresholds, and exact SER/BER for OOK, BPSK, QPSK, M-QAM, BFSK & DPSK.',
          theoryOverview:
            'Optimal digital receivers project noisy received waveforms onto an orthonormal Gram-Schmidt basis {φ_j(t)} via Matched Filters h_opt(t) = s(T − t). By Cauchy-Schwarz, matched filtering maximizes output sampling SNR strictly to 2E_s / N₀ regardless of pulse waveform shape—only signal energy E_s and two-sided noise density N₀/2 matter.\n\nIn constellation space, Maximum Likelihood (ML) picks the closest point minimizing Euclidean distance, whereas unequal symbol priors shift Maximum A Posteriori (MAP) thresholds toward the less-probable symbol. Constellation pair separation d_min directly controls symbol and bit error probabilities Q(d_min / √(2 N₀)), cleanly quantifying power vs bandwidth trade-offs across BPSK, QPSK, 16-QAM, and BFSK.',
          keyTakeaways: [
            'Antipodal BPSK (d_min = 2√E_b) outperforms orthogonal coherent BFSK (d_min = √(2E_b)) by 3 dB, and coherent OOK (d_min = √E_b) by 6 dB for the same average bit energy!',
            'Both BPSK and Gray-coded QPSK achieve IDENTICAL bit error probability P_b = Q(√(2E_b/N₀)), while QPSK doubles spectral efficiency!',
            'Matched filter peak output SNR = 2E / N₀ depends ONLY on pulse energy E and noise N₀, NOT on rectangular vs Gaussian vs triangular pulse shape.',
          ],
          commonPitfalls: [
            'Mistaking QPSK Symbol Error Rate (SER ≈ 2Q(√(2E_b/N₀))) for Bit Error Rate (BER = Q(√(2E_b/N₀)))!',
            'Omitting the √(2N₀) denominator or confusing E_s with E_b = E_s / log₂(M) inside Q-function arguments for M-ary constellations!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-cm-1',
              label: 'Matched filter impulse response, correlator & peak SNR = 2E/N₀',
              explanation:
                'Maximizing instantaneous signal-to-noise power ratio at sampling instant t = T in white noise (PSD N₀/2) yields optimal filter h_opt(t) = k · s(T − t) (a time-reversed, shifted replica of input pulse s(t)), mathematically identical at t = T to a multiply-and-integrate correlation receiver. Peak SNR_max = 2E_s / N₀.',
              formulaLatex: 'h_{\\text{opt}}(t) = s(T - t) \\iff H_{\\text{opt}}(f) = S^*(f)e^{-j2\\pi f T}, \\quad \\text{SNR}_{\\max} = \\frac{2E_s}{N_0}',
              examTip:
                'For arbitrary colored noise with PSD S_N(f), the generalized matched filter whitens noise first: H(f) = S*(f)e^{-j2πfT} / S_N(f).',
            },
            {
              id: 'chk-cm-2',
              label: 'Gram-Schmidt signal space & MAP vs ML decision thresholds',
              explanation:
                'Gram-Schmidt turns M transmit waveforms into K ≤ M orthonormal coordinates s_i ∈ ℝ^K with squared distance ||s_i||² = E_i. ML chooses s_k minimizing ||r − s_k|| (nearest neighbor Voronoi regions). Under unequal priors P(m₀) ≠ P(m₁), binary MAP moves decision boundary from midpoint 0 to γ_opt = (s₀ + s₁)/2 + [N₀ / (2(s₁ − s₀))] ln(P₀/P₁).',
              formulaLatex: '\\gamma_{\\text{MAP}} = \\frac{s_0 + s_1}{2} + \\frac{N_0}{2(s_1 - s_0)}\\ln\\!\\left(\\frac{P_0}{P_1}\\right)',
              examTip:
                'Notice when P₀ > P₁, the MAP threshold shifts CLOSER to s₁ so more noisy region gets assigned to higher-prior message m₀!',
            },
            {
              id: 'chk-cm-3',
              label: 'BPSK, QPSK, 16-QAM, BFSK, DPSK & passband bandwidth comparison',
              explanation:
                'Exact/union-bound BERs: BPSK P_b = Q(√(2E_b/N₀)); Coherent BFSK P_b = Q(√(E_b/N₀)); Non-coherent BFSK P_b = ½ e^{−E_b/(2N₀)}; DPSK P_b = ½ e^{−E_b/N₀}. For M-PSK with M ≥ 4, d_min = 2√E_s sin(π/M) giving SER ≈ 2Q(√(2E_s/N₀)sin(π/M)). For square 16-QAM with neighbor separation 2a, average symbol energy is E_s = 10a² (40 a² / 4).',
              formulaLatex: 'P_{e,\\text{BPSK}} = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right), \\quad P_{e,\\text{BFSK,coh}} = Q\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\quad P_{e,\\text{DPSK}} = \\frac{1}{2}e^{-E_b/N_0}',
              examTip:
                'Minimum frequency spacing Δf between orthogonal coherent FSK tones is 1/(2T_b), whereas non-coherent orthogonal FSK requires Δf = 1/T_b!',
            },
            {
              id: 'chk-cm-4',
              label: 'Carrier/symbol synchronization & Gray bit mapping',
              explanation:
                'Squaring loop or Costas loop recovers carrier phase 2f_c / phase-locked I-Q reference cleanly from suppressed-carrier BPSK/QPSK. Gray labeling guarantees adjacent constellation neighbors differ in exactly 1 bit so most likely nearest-neighbor symbol errors flip only 1 bit out of log₂(M), setting BER ≈ SER / log₂(M).',
              formulaLatex: '\\text{BER}_{\\text{Gray}} \\approx \\frac{\\text{SER}}{\\log_2 M}',
              examTip:
                'Check baseband vs passband null-to-null bandwidth carefully: BPSK passband null-to-null BW is 2 R_b, whereas QPSK null-to-null BW is R_b (since R_s = R_b/2)!',
            },
          ],
          resources: [
            { id: 'res-cm-1', title: 'Digital Comm & Matched Filters.pdf', kind: 'pdf', ref: 'PDF Library · COMM-01', pages: '25 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-comm-info',
      subjectId: 'sub-comm',
      title: 'Information Theory & Error-Control Coding',
      order: 5,
      topics: [
        {
          id: 'top-comm-info',
          subjectId: 'sub-comm',
          chapterId: 'ch-comm-info',
          title: 'Entropy, Mutual Info, Huffman, Shannon Capacity & Block/Cyclic Codes',
          keyFormulaLatex: 'C = B \\log_2\\!\\left(1 + \\frac{S}{N_0 B}\\right), \\quad G H^T = 0, \\quad t = \\left\\lfloor \\frac{d_{\\min}-1}{2} \\right\\rfloor',
          keyFormulaCaption: 'Shannon-Hartley AWGN capacity and linear block code parity orthogonality',
          summary:
            'Discrete entropy H(X), differential entropy, mutual information, Kraft inequality & Huffman prefix codes, BSC/BEC/AWGN capacity (-1.59 dB Shannon limit), and linear block/Hamming/CRC codes.',
          theoryOverview:
            'Information theory quantifies fundamental compression and communication limits independent of hardware circuits. Source entropy H(X) = −∑ p_i log₂ p_i measures average surprise per symbol and sets the exact lower bound on prefix-free lossless coding (Huffman coding approaches H(X) asymptotically across block extensions).\n\nAcross noisy channels, Mutual Information I(X;Y) = H(X) − H(X|Y) caps reliable error-free signaling rate at Channel Capacity C = max I(X;Y). Over continuous AWGN bandwidth B, Shannon-Hartley gives C = B log₂(1 + SNR), collapsing as B → ∞ to minimum energy-per-bit E_b/N₀ = ln(2) = −1.59 dB. Structured (n, k) linear block codes and polynomial CRC cyclic codes realize error detection and correction algebraically.',
          keyTakeaways: [
            'Entropy obeys 0 ≤ H(X) ≤ log₂ M, peaking at uniform equiprobable symbols; conditional entropy satisfies 0 ≤ H(X|Y) ≤ H(X).',
            'Kraft inequality requires any uniquely decodable/prefix binary code of codeword lengths l_i to obey ∑ 2^{−l_i} ≤ 1.',
            'Infinite-bandwidth Shannon limit: as B → ∞, capacity C_∞ = (S/N₀)/ln(2) ≈ 1.44 (S/N₀), forcing minimum E_b/N₀ = ln(2) ≈ 0.693 (−1.59 dB).',
          ],
          commonPitfalls: [
            'Using coding rate R = k/n without scaling bit energy properly: transmitting coded bits lowers per-channel-bit energy or trades bandwidth!',
            'Confusing Binary Symmetric Channel capacity C_BSC = 1 − H₂(p) with Binary Erasure Channel capacity C_BEC = 1 − ε!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-cm-in1',
              label: 'Source entropy, joint/conditional entropy & mutual information',
              explanation:
                'H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y). Mutual information I(X;Y) = H(X) − H(X|Y) = H(Y) − H(Y|X) is symmetric, always non-negative, and vanishes iff X and Y are independent. For a discrete memoryless source emitting R_s symbols/s, total information rate equals R_info = R_s · H(X) bits/s.',
              formulaLatex: 'I(X;Y) = H(X) - H(X\\mid Y) = H(X) + H(Y) - H(X,Y) \\ge 0',
              examTip:
                'Watch channel cascade symmetry: for deterministic noiseless or lossless mappings, verify H(X|Y) = 0 cleanly using transition matrix rows/columns!',
            },
            {
              id: 'chk-cm-in2',
              label: 'Kraft inequality, Huffman optimal prefix code & Lempel-Ziv',
              explanation:
                'Huffman coding repeatedly merges the two lowest-probability symbols bottom-up into a binary tree, producing an instantaneous prefix code achieving H(X) ≤ L_avg < H(X) + 1. Code efficiency η = H(X)/L_avg reaches 100% whenever all symbol probabilities are exact integer powers of 2 (2^{−k}).',
              formulaLatex: '\\sum_{i=1}^M 2^{-l_i} \\le 1, \\quad L_{\\text{avg}} = \\sum_{i=1}^M p_i l_i, \\quad \\eta = \\frac{H(X)}{L_{\\text{avg}}}',
              examTip:
                'Note that assigning merged probability nodes at tie-breaks doesn’t alter minimum L_avg, though choosing "combined last" minimizes codeword length variance!',
            },
            {
              id: 'chk-cm-in3',
              label: 'BSC, BEC & Shannon-Hartley AWGN channel capacity (-1.59 dB)',
              explanation:
                'Binary Symmetric Channel (bit-flip p) achieves C_BSC = 1 + p log₂ p + (1−p)log₂(1−p) bits/use; Binary Erasure Channel (erasure ε) achieves C_BEC = 1 − ε. Gaussian continuous channel achieves C = B log₂(1 + P/(N₀ B)) bps. Setting R = C = B log₂(1 + (R E_b)/(N₀ B)) yields trade-off between spectral efficiency R/B and required E_b/N₀.',
              formulaLatex: 'C_{\\text{BSC}} = 1 - H_2(p), \\quad \\left.\\frac{E_b}{N_0}\\right|_{\\min} = \\ln(2) \\approx -1.59\\text{ dB}',
              examTip:
                'A BSC with p = 0.5 has ZERO capacity (H₂(0.5) = 1), whereas p = 0.9 flipped output is identical in capacity to p = 0.1 (just invert bits at receiver)!',
            },
            {
              id: 'chk-cm-in4',
              label: 'Linear block codes (G, H, syndrome), Hamming & CRC cyclic codes',
              explanation:
                'Systematic (n, k) generator matrix G = [I_k | P] creates codewords c = m G with parity check H = [Pᵀ | I_{n−k}] obeying G Hᵀ = 0. Received word r produces syndrome s = r Hᵀ = e Hᵀ. Minimum Hamming distance d_min equals minimum nonzero weight of all valid codewords (or smallest number of linearly dependent columns in H!). Hamming codes satisfy n = 2ᵐ − 1, k = n − m, d_min = 3. Cyclic codes generate code polynomials c(x) = q(x) g(x) modulo xⁿ − 1.',
              formulaLatex: 's = r H^T = e H^T, \\quad t_{\\text{detect}} = d_{\\min} - 1, \\quad t_{\\text{correct}} = \\left\\lfloor\\frac{d_{\\min}-1}{2}\\right\\rfloor',
              examTip:
                'For systematic single-error Hamming syndrome decoding, match computed syndrome column directly to columns of H—the matching column index is the exact corrupted bit position!',
            },
          ],
          resources: [
            { id: 'res-cm-in1', title: 'Information Theory & Coding.pdf', kind: 'pdf', ref: 'PDF Library · COMM-04', pages: '19 pages' },
          ],
        },
      ],
    },
  ],
};
