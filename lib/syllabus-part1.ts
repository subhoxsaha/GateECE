import type { Subject } from './types';

export const SYLLABUS_PART_1: Subject[] = [
  {
    id: 'sub-em',
    code: 'EM',
    title: 'Engineering Mathematics',
    examWeightPercent: 13,
    overview:
      'Engineering Mathematics carries roughly 13% weightage in GATE ECE and serves as the analytical backbone for Circuits, Signals, Control, Communications, and Electromagnetics. Core areas include Linear Algebra, Single- & Multi-Variable Calculus, Vector Calculus, Ordinary & Partial Differential Equations, Complex Variables, Probability & Statistics, and Numerical Methods. Questions consistently test structural properties—such as matrix rank, eigenvalue invariance, residue enclosures, and Gaussian tail bounds—rather than brute-force computation.',
    chapters: [
      {
        id: 'ch-em-la',
        subjectId: 'sub-em',
        title: 'Linear Algebra',
        order: 1,
        topics: [
          {
            id: 'top-em-eigen',
            subjectId: 'sub-em',
            chapterId: 'ch-em-la',
            title: 'Matrix Algebra, Systems of Equations & Eigenvalues',
            keyFormulaLatex: 'A\\mathbf{v} = \\lambda \\mathbf{v}, \\quad \\det(A - \\lambda I) = 0',
            keyFormulaCaption: 'Characteristic equation for eigenvalues and modal decomposition',
            summary:
              'Vector spaces, rank-nullity theorem, consistency of linear systems, eigenvalues, eigenvectors, and Cayley-Hamilton theorem.',
            theoryOverview:
              'Linear algebra governs state-space control, multi-port circuit equations, and MIMO signal processing. Viewed geometrically, an m×n matrix A maps vectors from Rⁿ to Rᵐ: its column space spans all reachable outputs b = Ax, while its null space (kernel) collects all homogeneous solutions Ax = 0. The rank r of A simultaneously equals the number of linearly independent rows, linearly independent columns, and nonzero singular values.\n\nEigenvalue decomposition reveals invariant directions of a square linear operator where Av merely scales v by λ. Trace(A) equals the sum of all eigenvalues (counted with algebraic multiplicity), and det(A) equals their product. Diagonalizability requires n linearly independent eigenvectors—guaranteed automatically for distinct eigenvalues and for all real symmetric or Hermitian matrices.',
            keyTakeaways: [
              'If rank(A) = rank([A|b]) = n (number of unknowns), the system Ax = b has a unique solution; if equal and < n, infinitely many solutions exist.',
              'Real symmetric matrices (Aᵀ = A) and Hermitian matrices (Aᴴ = A) always have real eigenvalues and mutually orthogonal eigenvectors across distinct eigenspaces.',
              'Every square matrix satisfies its own characteristic polynomial p(A) = 0 (Cayley-Hamilton theorem), letting you express A⁻¹ and high powers Aᵏ as degree ≤ (n−1) polynomials.',
            ],
            commonPitfalls: [
              'Assuming equal algebraic and geometric multiplicity for repeated eigenvalues: a repeated eigenvalue may yield fewer independent eigenvectors (defective matrix).',
              'Forgetting that det(cA) = cⁿ det(A) for an n×n matrix, not c·det(A).',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-em-1',
                label: 'Vector space basis, linear independence & rank-nullity',
                explanation:
                  'A vector set {v₁, ..., v_k} is linearly independent if ∑ c_i v_i = 0 forces every c_i = 0; any maximal linearly independent subset spanning a subspace forms a basis. For any m×n matrix A, the Rank-Nullity Theorem states rank(A) + nullity(A) = n, where nullity(A) is the dimension of the solution space of Ax = 0. Elementary row operations preserve row space and rank, though they change column space.',
                formulaLatex: '\\text{rank}(A) + \\text{nullity}(A) = n, \\quad \\text{rank}(AB) \\le \\min(\\text{rank}(A), \\text{rank}(B))',
                examTip:
                  'For a rank-1 matrix u vᵀ (outer product of nonzero vectors), rank is 1, nullity is n−1, and the single nonzero eigenvalue equals vᵀu = tr(uvᵀ).',
              },
              {
                id: 'chk-em-2',
                label: 'System of linear equations (consistent vs inconsistent)',
                explanation:
                  'By the Rouché–Capelli theorem, an inhomogeneous system Ax = b is consistent if and only if rank(A) equals rank([A|b]). When consistent with r = rank(A) < n unknowns, the general solution contains (n − r) free parameters. A homogeneous system Ax = 0 is always consistent; it admits non-trivial (nonzero) solutions if and only if rank(A) < n (i.e., det(A) = 0 for square A).',
                formulaLatex: '\\text{Consistent} \\iff \\text{rank}(A) = \\text{rank}([A \\mid b])',
                examTip:
                  'Use Gaussian elimination on the augmented matrix [A|b] and inspect the bottom echelon row [0 ... 0 | c]: c ≠ 0 proves inconsistency immediately.',
              },
              {
                id: 'chk-em-3',
                label: 'Eigenvalues, eigenvectors & Cayley-Hamilton theorem',
                explanation:
                  'Eigenvalues satisfy det(A − λI) = 0. Spectral mapping states that if λ is an eigenvalue of A, then f(λ) is an eigenvalue of any polynomial/analytic matrix function f(A)—for example, λᵏ for Aᵏ, 1/λ for A⁻¹, and (λ² + 1) for A² + I. Cayley-Hamilton guarantees p(A) = 0, enabling rapid reduction of A³ or A⁴ without full diagonalization.',
                formulaLatex: '\\sum_{i=1}^n \\lambda_i = \\text{tr}(A), \\quad \\prod_{i=1}^n \\lambda_i = \\det(A)',
                examTip:
                  'GATE 1-mark questions frequently give eigenvalues of A and ask for tr(A² + 2A) or det(A⁻¹): apply f(λ_i) directly instead of reconstructing A.',
              },
              {
                id: 'chk-em-4',
                label: 'Symmetric, skew-symmetric & orthogonal matrices',
                explanation:
                  'Real symmetric matrices (Aᵀ = A) possess real eigenvalues and can be orthogonally diagonalized as A = QΛQᵀ. Real skew-symmetric matrices (Aᵀ = −A) have purely imaginary or zero eigenvalues and zero diagonal entries; their odd-order determinants are always zero. Orthogonal matrices satisfy Qᵀ = Q⁻¹, have |det(Q)| = 1, eigenvalues of unit magnitude |λ| = 1, and preserve inner products and Euclidean lengths.',
                formulaLatex: 'Q^T Q = I \\implies \\|Q\\mathbf{x}\\|_2 = \\|\\mathbf{x}\\|_2, \\quad |\\lambda_i| = 1',
                examTip:
                  'Check row/column dot products when testing orthogonality: orthonormal columns immediately imply Q⁻¹ = Qᵀ.',
              },
            ],
            resources: [
              { id: 'res-em-1', title: 'Linear Algebra Formula Sheet.pdf', kind: 'pdf', ref: 'PDF Library · EM-01', pages: '14 pages' },
              { id: 'res-em-2', title: 'MIT 18.06 Eigenvalues Lecture Reference', kind: 'lecture', ref: 'Gilbert Strang Ch. 6' },
            ],
          },
        ],
      },
      {
        id: 'ch-em-calc',
        subjectId: 'sub-em',
        title: 'Calculus, Vector Calculus & Complex Variables',
        order: 2,
        topics: [
          {
            id: 'top-em-calc-single',
            subjectId: 'sub-em',
            chapterId: 'ch-em-calc',
            title: 'Mean Value Theorems, Taylor Series & Multiple Integrals',
            keyFormulaLatex: 'f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x-a)^n',
            keyFormulaCaption: 'Taylor series expansion around point x = a',
            summary:
              'Limits, continuity, Rolle/Lagrange/Cauchy mean value theorems, maxima/minima, partial derivatives, and double/triple integrals.',
            theoryOverview:
              'Single- and multivariable calculus provides the machinery for local linearization, optimization, and field integration. Mean Value Theorems bridge discrete interval differences to instantaneous derivatives, guaranteeing existence of stationary slopes or tangent points on smooth curves. Taylor expansions approximate nonlinear circuit and device laws (such as diode exponentials around a Q-point) using polynomial truncations with bounded Lagrange remainders.\n\nIn multivariable calculus, total differentials sum partial sensitivities along coordinate directions, and constrained optimization aligns level-surface gradients via Lagrange multipliers. Multiple integrals evaluate area, volume, and probability masses over curved regions by transforming coordinates using the Jacobian determinant.',
            keyTakeaways: [
              'L’Hôpital’s rule applies strictly to 0/0 or ∞/∞ indeterminate forms; rewrite 0·∞, ∞−∞, and 1^∞ forms first (via logarithms for exponential limits).',
              'For 2D stationary points (∇f = 0) with r = f_xx, s = f_xy, t = f_yy: rt − s² > 0 & r > 0 gives a local minimum; rt − s² > 0 & r < 0 gives a local maximum; rt − s² < 0 gives a saddle point.',
              'Reversing the order of double integration requires sketching the bounding curves cleanly to find new limits before integrating.',
            ],
            commonPitfalls: [
              'Evaluating global extrema on a closed interval [a, b] without checking the endpoints f(a) and f(b) alongside interior critical points.',
              'Omitting the Jacobian factor r (polar/cylindrical) or r² sinθ (spherical) when changing integral variables.',
            ],
            weightage: 'Core',
            checklist: [
              {
                id: 'chk-em-cs1',
                label: 'Rolle’s, Lagrange’s & Cauchy’s Mean Value Theorems',
                explanation:
                  'Rolle’s Theorem states that if f is continuous on [a,b], differentiable on (a,b), and f(a) = f(b), there exists c ∈ (a,b) with f′(c) = 0. Lagrange’s MVT removes f(a) = f(b), guaranteeing f′(c) = [f(b) − f(a)] / (b − a). Cauchy’s MVT extends this ratio to two functions: f′(c)/g′(c) = [f(b) − f(a)] / [g(b) − g(a)] provided g′(x) ≠ 0.',
                formulaLatex: 'f\'(c) = \\frac{f(b) - f(a)}{b - a}, \\quad c \\in (a,b)',
                examTip:
                  'Verify differentiability at interior corners (such as |x| at x = 0) before applying Rolle or Lagrange MVT—non-differentiability invalidates the guarantee.',
              },
              {
                id: 'chk-em-cs2',
                label: 'Maxima, minima & constrained optimization (Lagrange multipliers)',
                explanation:
                  'Interior extrema satisfy ∇f = 0 (first-order necessary condition) and definite Hessian sign (second-order sufficient condition). Under an equality constraint g(x, y, z) = 0, optimal candidates satisfy ∇f = λ∇g simultaneously with g = 0, because level surfaces of f and g must share parallel normals at a constrained extremum.',
                formulaLatex: '\\mathcal{L}(x,y,\\lambda) = f(x,y) - \\lambda g(x,y), \\quad \\nabla \\mathcal{L} = 0',
                examTip:
                  'Notice that points where ∇f = 0 with rt − s² = 0 are inconclusive by the second-derivative test; inspect higher-order variations around the point.',
              },
              {
                id: 'chk-em-cs3',
                label: 'Change of order & coordinate transforms in multiple integrals',
                explanation:
                  'In double integrals ∫∫ f(x,y) dx dy, changing integration order swaps horizontal slicing for vertical slicing over the exact same 2D domain. Transforming (x,y) → (u,v) scales the area element by |det J| = |∂(x,y)/∂(u,v)|. Symmetries (odd integrand over symmetric bounds) frequently evaluate to zero without full integration.',
                formulaLatex: 'dx\\,dy = r\\,dr\\,d\\theta, \\quad dx\\,dy\\,dz = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi',
                examTip:
                  'Always sketch the region of integration in the xy-plane whenever inner limits depend on the outer variable.',
              },
            ],
            resources: [
              { id: 'res-em-cs1', title: 'Engineering Calculus Notes.pdf', kind: 'pdf', ref: 'PDF Library · EM-04', pages: '16 pages' },
            ],
          },
          {
            id: 'top-em-vec-calc',
            subjectId: 'sub-em',
            chapterId: 'ch-em-calc',
            title: 'Vector Calculus & Integral Theorems',
            keyFormulaLatex: '\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S}',
            keyFormulaCaption: 'Stokes Theorem relating line circulation to curl surface flux',
            summary:
              'Gradient, divergence, curl, directional derivatives, line/surface/volume integrals, Green, Gauss divergence, and Stokes theorems.',
            theoryOverview:
              'Vector calculus provides the differential and integral operators behind all of Electromagnetics. The gradient ∇φ converts a scalar potential into a normal vector pointing toward maximum spatial rate of change. The divergence ∇·F measures net outward flux per unit infinitesimal volume (sources minus sinks), whereas the curl ∇×F measures local rotational circulation density around an axis given by the right-hand rule.\n\nThe three fundamental integral theorems—Green’s, Stokes’, and Gauss’s Divergence Theorem—are multidimensional generalizations of the Fundamental Theorem of Calculus. They trade boundary integrals (closed curves or closed surfaces) for higher-dimensional interior integrals of curl or divergence, turning tedious parameterized surface/line integrals into elementary volume or area evaluations.',
            keyTakeaways: [
              'A vector field F is conservative (irrotational, path-independent) on a simply connected domain iff ∇ × F = 0, allowing F = ∇φ and ∮ F·dr = 0.',
              'A solenoidal field satisfies ∇ · F = 0 everywhere, implying net outward flux through any closed surface is zero (e.g., magnetic flux density ∇·B = 0).',
              'Identity checks: ∇ × (∇φ) ≡ 0 (curl of a gradient is zero) and ∇ · (∇ × F) ≡ 0 (divergence of a curl is zero).',
            ],
            commonPitfalls: [
              'Applying Gauss Divergence Theorem to an open surface without closing it with an auxiliary cap surface.',
              'Evaluating line integrals around a singularity like (−y, x)/(x² + y²) at the origin using Green’s theorem—the domain is not simply connected if (0,0) is enclosed!',
            ],
            weightage: 'Core',
            checklist: [
              {
                id: 'chk-em-vc1',
                label: 'Gradient, directional derivative & tangent planes',
                explanation:
                  'For a differentiable scalar field φ(x,y,z), ∇φ is normal to the level surface φ = const. The directional derivative along a unit vector û = v / |v| is D_u φ = ∇φ · û. Consequently, the maximum rate of increase equals |∇φ| and occurs directly along ∇φ.',
                formulaLatex: 'D_{\\hat{u}}\\phi = \\nabla \\phi \\cdot \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}',
                examTip:
                  'Never dot ∇φ with a non-unit direction vector v—always normalize v by dividing by ||v|| first.',
              },
              {
                id: 'chk-em-vc2',
                label: 'Divergence and curl physical interpretation',
                explanation:
                  'In Cartesian coordinates, ∇·F = ∂F_x/∂x + ∂F_y/∂y + ∂F_z/∂z is a scalar measuring outward expansion, while ∇×F is a vector capturing swirl. Note the radial field r = xî + yĵ + zk̂ has ∇·r = 3 and ∇×r = 0, whereas r / r³ has ∇·(r/r³) = 0 everywhere except the origin (point source).',
                formulaLatex: '\\nabla \\cdot \\mathbf{r} = 3, \\quad \\nabla \\times \\mathbf{r} = \\mathbf{0}',
                examTip:
                  'Test ∇×F = 0 first when asked for a line integral ∫ F·dr along a complicated curve; if true, simply find scalar potential φ and take φ(B) − φ(A).',
              },
              {
                id: 'chk-em-vc3',
                label: 'Gauss divergence & Stokes surface-volume transforms',
                explanation:
                  'Gauss Divergence Theorem states ∯_S F·dS = ∭_V (∇·F) dV for any closed outward-oriented surface enclosing volume V. Stokes’ Theorem equates closed-curve circulation ∮_C F·dr to ∬_S (∇×F)·dS over ANY open spanning surface S sharing boundary C (chosen as simple as a flat disc or plane). Green’s theorem is Stokes’ theorem restricted to the xy-plane.',
                formulaLatex: '\\oiint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_V (\\nabla \\cdot \\mathbf{F})\\,dV',
                examTip:
                  'By Stokes’ theorem, any two open surfaces S₁ and S₂ sharing the same boundary curve C carry identical curl flux ∬(∇×F)·dS.',
              },
            ],
            resources: [
              { id: 'res-em-3', title: 'Vector Calculus Theorems.pdf', kind: 'pdf', ref: 'PDF Library · EM-02', pages: '11 pages' },
            ],
          },
          {
            id: 'top-em-complex',
            subjectId: 'sub-em',
            chapterId: 'ch-em-calc',
            title: 'Complex Variables & Contour Integration',
            keyFormulaLatex: '\\oint_C f(z)\\,dz = 2\\pi j \\sum \\text{Res}(f, z_k)',
            keyFormulaCaption: 'Cauchy Residue Theorem for closed counterclockwise contours',
            summary:
              'Analytic functions, Cauchy-Riemann equations, harmonic conjugates, Taylor/Laurent series, poles, and residue integration.',
            theoryOverview:
              'Complex analysis forms the theoretical foundation of Laplace transforms, Z-transforms, Nyquist stability contours, and inverse transform integrals. A complex function f(z) = u(x,y) + jv(x,y) is analytic at z₀ if its derivative exists across an entire open neighborhood of z₀—a much stricter condition than real differentiability that forces u and v to satisfy the Cauchy-Riemann equations and Laplace’s harmonic equation ∇²u = ∇²v = 0.\n\nContour integrals in the complex plane exhibit remarkable topological invariance: deforming a closed path without crossing singularities leaves the integral unchanged. Singularities inside a contour are isolated via Laurent series expansions containing negative powers (z − z₀)⁻ⁿ, where the coefficient a₋₁ of (z − z₀)⁻¹ is the residue that solely determines the closed-loop integral.',
            keyTakeaways: [
              'If f(z) is analytic inside and on a simple closed contour C, Cauchy-Goursat Theorem guarantees ∮_C f(z) dz = 0.',
              'For a simple pole at z₀, Res(f, z₀) = lim_{z→z₀} (z − z₀)f(z); for P(z)/Q(z) with simple root Q(z₀)=0, Res = P(z₀)/Q′(z₀).',
              'Taylor series converges inside the largest open disc centered at z₀ that avoids all singularities of f(z).',
            ],
            commonPitfalls: [
              'Computing residues for poles located OUTSIDE the specified contour C—only strictly enclosed singularities contribute!',
              'Confusing clockwise vs counterclockwise orientation: clockwise traversal flips the sign to −2πj ∑ Res.',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-em-cx1',
                label: 'Analyticity & Cauchy-Riemann equations',
                explanation:
                  'For f(z) = u(x,y) + jv(x,y) to be analytic on a domain, partial derivatives u_x, u_y, v_x, v_y must be continuous and obey u_x = v_y and u_y = −v_x (or in polar form, u_r = (1/r)v_θ and v_r = −(1/r)u_θ). Functions like |z|² or z* satisfy C-R only at a single point or nowhere and are non-analytic.',
                formulaLatex: '\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\quad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}',
                examTip:
                  'Given harmonic u(x,y), recover its harmonic conjugate v(x,y) by integrating dv = (−u_y)dx + (u_x)dy.',
              },
              {
                id: 'chk-em-cx2',
                label: 'Laurent series & classification of singularities',
                explanation:
                  'Around an isolated singularity z₀, a Laurent series expands f(z) = ∑_{n=0}^∞ a_n (z−z₀)ⁿ + ∑_{n=1}^∞ b_n (z−z₀)⁻ⁿ. No negative powers (removable singularity, e.g. sin(z)/z at 0); finite N negative terms (pole of order N); infinitely many negative powers (essential singularity, e.g. e^{1/z} at 0). Different annular regions |z| < r₁, r₁ < |z| < r₂, |z| > r₂ produce distinct Laurent series for the same f(z).',
                formulaLatex: 'f(z) = \\sum_{n=-\\infty}^{\\infty} c_n (z - z_0)^n, \\quad \\text{Res}(f, z_0) = c_{-1}',
                examTip:
                  'When expanding 1/[(z−1)(z−2)] in an annulus 1 < |z| < 2, expand 1/(z−1) in negative powers of z and 1/(z−2) in positive powers of z.',
              },
              {
                id: 'chk-em-cx3',
                label: 'Cauchy Integral Formula & Residue Theorem',
                explanation:
                  'Cauchy’s Integral Formula evaluates ∮_C f(z)/(z − z₀)ⁿ⁺¹ dz = (2πj / n!) f⁽ⁿ⁾(z₀) when f is analytic inside C and z₀ lies strictly inside C. More generally, the Residue Theorem sums residues across all enclosed poles, using the order-m pole formula Res = [1/(m−1)!] lim_{z→z₀} d^{m−1}/dz^{m−1} [(z−z₀)ᵐ f(z)].',
                formulaLatex: '\\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz = \\frac{2\\pi j}{n!} f^{(n)}(z_0)',
                examTip:
                  'For poles of order 1, P(z₀)/Q′(z₀) is far faster and less error-prone than factoring Q(z).',
              },
            ],
            resources: [
              { id: 'res-em-cx1', title: 'Complex Analysis & Residues.pdf', kind: 'pdf', ref: 'PDF Library · EM-05', pages: '13 pages' },
            ],
          },
        ],
      },
      {
        id: 'ch-em-ode-prob',
        subjectId: 'sub-em',
        title: 'Differential Equations, Probability & Numerical Methods',
        order: 3,
        topics: [
          {
            id: 'top-em-ode',
            subjectId: 'sub-em',
            chapterId: 'ch-em-ode-prob',
            title: 'Ordinary & Partial Differential Equations',
            keyFormulaLatex: 'y(x) = y_h(x) + y_p(x), \\quad \\frac{dy}{dx} + P(x)y = Q(x)',
            keyFormulaCaption: 'Superposition of homogeneous and particular solutions for linear ODEs',
            summary:
              'First-order linear/exact/Bernoulli ODEs, higher-order constant-coefficient & Cauchy-Euler ODEs, and 1D wave/heat/Laplace PDEs.',
            theoryOverview:
              'Differential equations model dynamic energy exchange across RLC networks, semiconductor carrier diffusion, and wave propagation along transmission lines. A linear ODE satisfies superposition: its general solution decomposes into a homogeneous (natural/zero-input) solution governed by initial conditions and a particular (forced/steady-state) solution driven by external excitation.\n\nSecond-order constant-coefficient equations convert differentiation into algebraic characteristic roots r₁, r₂ whose sign and imaginary parts determine exponential decay, critical damping, or oscillatory ringing. Variable-coefficient Cauchy-Euler equations reduce to constant coefficients under the logarithmic transformation x = eᵗ, while linear second-order PDEs split cleanly into elliptic, parabolic, and hyperbolic physical regimes.',
            keyTakeaways: [
              'For Cauchy-Euler equations x²y″ + axy′ + by = 0, substitute x = eᵗ (so xy′ = Dy, x²y″ = D(D−1)y with D = d/dt) to obtain a constant-coefficient ODE.',
              'Second-order linear PDE Au_xx + Bu_xy + Cu_yy + ... = 0 is classified by discriminant Δ = B² − 4AC: elliptic (< 0), parabolic (= 0), or hyperbolic (> 0).',
              'For Bernoulli ODE y′ + P(x)y = Q(x)yⁿ, substitute v = y^{1−n} to linearize directly.',
            ],
            commonPitfalls: [
              'Using the particular-integral shortcut 1/f(D) [e^{ax}] when f(a) = 0 without multiplying by x and differentiating f′(D).',
              'Forgetting that two linearly independent solutions y₁, y₂ require a nonzero Wronskian W(y₁, y₂) = y₁y₂′ − y₁′y₂.',
            ],
            weightage: 'Core',
            checklist: [
              {
                id: 'chk-em-od1',
                label: 'First-order linear, exact & integrating factors',
                explanation:
                  'Separable equations isolate x and y on opposite sides. Exact equations M(x,y)dx + N(x,y)dy = 0 satisfy ∂M/∂y = ∂N/∂x and integrate directly to ∫M dx + ∫(N terms free of x) dy = C. Standard linear first-order equations y′ + P(x)y = Q(x) multiply through by integrating factor μ(x) = exp(∫ P(x)dx) to collapse the LHS into (μy)′.',
                formulaLatex: '\\mu(x) = e^{\\int P(x)\\,dx}, \\quad y\\mu(x) = \\int Q(x)\\mu(x)\\,dx + C',
                examTip:
                  'Check if an equation is linear in x(y) (i.e., dx/dy + P(y)x = Q(y)) whenever it looks nonlinear in y(x).',
              },
              {
                id: 'chk-em-od2',
                label: 'Second-order homogeneous & particular solutions',
                explanation:
                  'Solve characteristic equation ar² + br + c = 0: distinct real roots give c₁e^{r₁x} + c₂e^{r₂x}; repeated root r gives (c₁ + c₂x)e^{rx}; complex pair α ± jβ gives e^{αx}(c₁cosβx + c₂sinβx). For forced inputs e^{ax}, sin/cos(ωx), or polynomials, apply method of undetermined coefficients or variation of parameters.',
                formulaLatex: 'r = \\alpha \\pm j\\beta \\implies y_h(x) = e^{\\alpha x}(c_1\\cos\\beta x + c_2\\sin\\beta x)',
                examTip:
                  'If the forcing function matches a term already present in y_h(x), multiply the trial y_p(x) by xˢ where s is the root multiplicity.',
              },
              {
                id: 'chk-em-od3',
                label: 'PDE classification & separation of variables',
                explanation:
                  'Canonical 2D physics PDEs map directly to discriminant B² − 4AC: Laplace’s equation u_xx + u_yy = 0 is elliptic (steady electrostatics), 1D Heat/Diffusion equation u_t = α u_xx is parabolic (minority-carrier diffusion), and 1D Wave equation u_tt = c² u_xx is hyperbolic (lossless transmission line). Separation of variables u(x,t) = X(x)T(t) converts PDEs into coupled ODE eigenvalue problems.',
                formulaLatex: '\\Delta = B^2 - 4AC: \\; <0\\text{ Elliptic}, \\; =0\\text{ Parabolic}, \\; >0\\text{ Hyperbolic}',
                examTip:
                  'In PDE classification, only the highest second-order derivative coefficients (A, B, C) affect B² − 4AC; lower-order terms are ignored.',
              },
            ],
            resources: [
              { id: 'res-em-od1', title: 'ODE & PDE Summary.pdf', kind: 'pdf', ref: 'PDF Library · EM-06', pages: '15 pages' },
            ],
          },
          {
            id: 'top-em-prob',
            subjectId: 'sub-em',
            chapterId: 'ch-em-ode-prob',
            title: 'Probability, Random Variables & Numerical Methods',
            keyFormulaLatex: 'P(A|B) = \\frac{P(B|A)P(A)}{P(B)}, \\quad \\text{Var}(X) = E[X^2] - (E[X])^2',
            keyFormulaCaption: 'Bayes theorem and variance identity for random variables',
            summary:
              'Conditional probability, Bayes theorem, Binomial/Poisson/Exponential/Uniform/Normal distributions, CLT, and Newton-Raphson/Simpson methods.',
            theoryOverview:
              'Probability and random variables underpin both Engineering Mathematics and Digital Communications (AWGN noise, MAP/ML detection, and bit-error bounds). Events form sigma-algebras measured by Kolmogorov axioms, while random variables map outcomes onto real numbers governed by cumulative distribution functions F_X(x) and probability densities f_X(x). Expectation acts as a linear operator, whereas variance measures spread and scales quadratically under constant multipliers.\n\nNumerical methods handle algebraic roots and definite integrals lacking closed-form antiderivatives. GATE emphasizes order of convergence, exactness degree of quadrature rules (Trapezoidal vs Simpson’s 1/3), and step-error scaling of Euler and Runge-Kutta ODE solvers.',
            keyTakeaways: [
              'For independent random variables, E[XY] = E[X]E[Y] and Var(aX ± bY) = a²Var(X) + b²Var(Y) — variances ALWAYS add even when subtracting variables.',
              'Newton-Raphson x_{n+1} = x_n − f(x_n)/f′(x_n) converges quadratically near simple roots, whereas Bisection converges linearly.',
              'Simpson’s 1/3 rule requires an even number of equal subintervals (odd number of points) and integrates polynomials up to degree 3 with zero error.',
            ],
            commonPitfalls: [
              'Confusing uncorrelated (Cov(X,Y)=0) with statistically independent: independence implies uncorrelated, but uncorrelated only implies independence for jointly Gaussian RVs.',
              'Using P(A∪B) = P(A) + P(B) for non-disjoint events without subtracting P(A∩B).',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-em-pr1',
                label: 'Bayes theorem and total probability partitions',
                explanation:
                  'If {B₁, B₂, ..., B_k} partitions the sample space into mutually exclusive, collectively exhaustive hypotheses, Total Probability gives P(A) = ∑ P(A|B_i)P(B_i). Bayes’ Theorem inverts conditioning to compute posterior belief P(B_i|A) = P(A|B_i)P(B_i)/P(A).',
                formulaLatex: 'P(B_i \\mid A) = \\frac{P(A \\mid B_i)P(B_i)}{\\sum_j P(A \\mid B_j)P(B_j)}',
                examTip:
                  'Draw a probability tree for binary symmetric channels (BSC) or multi-stage manufacturing tests to avoid conditioning inversion errors.',
              },
              {
                id: 'chk-em-pr2',
                label: 'PMF, PDF, CDF and standard distributions',
                explanation:
                  'Valid PDFs satisfy f_X(x) ≥ 0 and ∫_{-∞}^∞ f_X(x)dx = 1; CDF F_X(x) = P(X ≤ x) is monotonically non-decreasing from 0 to 1. Key parameters: Binomial(n,p) has mean np, var np(1−p); Poisson(λ) has mean = var = λ; Uniform(a,b) has mean (a+b)/2, var (b−a)²/12; Exponential(λ) has mean 1/λ, var 1/λ² and is memoryless.',
                formulaLatex: 'F_X(x) = \\int_{-\\infty}^{x} f_X(u)\\,du, \\quad P(X > a+b \\mid X > a) = P(X > b)',
                examTip:
                  'Poisson approximates Binomial when n is large and p is small with λ = np; inter-arrival times of a Poisson process follow an Exponential(λ) PDF.',
              },
              {
                id: 'chk-em-pr3',
                label: 'Mean, variance, correlation & Gaussian Q-function',
                explanation:
                  'For any Normal random variable X ~ N(μ, σ²), standardize via Z = (X − μ)/σ ~ N(0, 1). Tail probability P(X > x) = Q((x − μ)/σ) where Q(z) = (1/√(2π)) ∫_z^∞ e^{-u²/2}du and Q(−z) = 1 − Q(z). By Central Limit Theorem, the sum of n i.i.d. finite-variance RVs approaches N(nμ, nσ²).',
                formulaLatex: 'P(X > x) = Q\\!\\left(\\frac{x - \\mu}{\\sigma}\\right), \\quad Q(-z) = 1 - Q(z)',
                examTip:
                  'Remember 68–95–99.7% rule for ±1σ, ±2σ, ±3σ around mean μ for quick sanity checks on Gaussian NAT questions.',
              },
              {
                id: 'chk-em-pr4',
                label: 'Newton-Raphson, Trapezoidal, Simpson & RK numerical methods',
                explanation:
                  'Newton-Raphson iterates x_{n+1} = x_n − f(x_n)/f′(x_n) (fails if f′(x_n)=0 or near inflection). Trapezoidal rule has O(h²) global error; Simpson’s 1/3 rule weights endpoints by 1, odd interior points by 4, and even interior points by 2 with O(h⁴) error. Euler’s ODE step y_{n+1} = y_n + h f(x_n, y_n) is first-order O(h), whereas RK4 achieves fourth-order O(h⁴) accuracy.',
                formulaLatex: '\\int_{x_0}^{x_n} y\\,dx \\approx \\frac{h}{3}\\left[(y_0 + y_n) + 4\\sum_{\\text{odd}} y_i + 2\\sum_{\\text{even}} y_i\\right]',
                examTip:
                  'When estimating √N via Newton-Raphson on f(x) = x² − N, the update simplifies cleanly to x_{n+1} = 0.5(x_n + N/x_n).',
              },
            ],
            resources: [
              { id: 'res-em-4', title: 'Probability & RV Reference.pdf', kind: 'pdf', ref: 'PDF Library · EM-03', pages: '18 pages' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'sub-net',
    code: 'NET',
    title: 'Networks',
    examWeightPercent: 10,
    overview:
      'Networks accounts for roughly 10% of GATE ECE marks and rewards systematic topological and transform-domain discipline. Coverage spans Graph Theory (incidence, tie-set, cut-set matrices), Nodal/Mesh analysis with dependent sources, Network Theorems (Superposition, Thevenin, Norton, Maximum Power, Tellegen, Reciprocity), Sinusoidal Steady-State & Resonance, First- and Second-Order Transients, Laplace s-domain circuits with mutual inductance, and Two-Port Network Parameters.',
    chapters: [
      {
        id: 'ch-net-theorems',
        subjectId: 'sub-net',
        title: 'Circuit Theorems, Graph Theory & Steady-State',
        order: 1,
        topics: [
          {
            id: 'top-net-thevenin',
            subjectId: 'sub-net',
            chapterId: 'ch-net-theorems',
            title: 'Graph Theory, Node/Mesh Analysis, Thevenin & Maximum Power',
            keyFormulaLatex: 'P_{\\max} = \\frac{|V_{th}|^2}{8 R_{th}} \\quad (Z_L = Z_{th}^*)',
            keyFormulaCaption: 'Maximum AC power transfer theorem for complex conjugate load',
            summary:
              'Network topology matrices, KCL, KVL, dependent sources, Superposition, Thevenin/Norton equivalents, Tellegen theorem, and maximum power transfer.',
            theoryOverview:
              'Linear lumped circuits are governed by topological constraints (KCL at nodes and KVL around loops, encoded orthogonally in incidence, tie-set, and cut-set matrices) combined with element V-I laws. Network graph theory shows that a connected graph with N nodes and B branches splits into any tree of (N − 1) twigs and (B − N + 1) co-tree links, giving exact numbers of independent KCL and KVL equations.\n\nThevenin and Norton theorems collapse any linear multi-source network into a single voltage or current source in series/parallel with an equivalent impedance Z_th. When dependent sources exist, turning off independent sources leaves dependent sources active, requiring an external test voltage or current source at the port to determine Z_th = V_test / I_test.',
            keyTakeaways: [
              'For a connected graph with N nodes and B branches: twigs = N − 1, independent cut-set (KCL) equations = N − 1, and independent tie-set (KVL) links = B − N + 1.',
              'Maximum power to a purely resistive load R_L from complex source Z_th = R_th + jX_th occurs at R_L = |Z_th| = √(R_th² + X_th²), NOT R_L = R_th.',
              'Tellegen’s Theorem guarantees ∑ v_k i_k = 0 across all branches in ANY lumped network (linear, nonlinear, active, or time-varying) obeying KCL/KVL.',
            ],
            commonPitfalls: [
              'Using Superposition directly to sum power: power is quadratic (I²R), so you must sum branch currents or node voltages first, then compute total power.',
              'Zeroing dependent sources while computing R_th—ONLY independent sources (V=0 short, I=0 open) are deactivated.',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-net-1',
                label: 'Graph theory (incidence, tie-set, cut-set) & dependent sources',
                explanation:
                  'Reduced incidence matrix A has dimension (N−1)×B with rank N−1; the fundamental cut-set matrix Q_f satisfies Q_f I_b = 0, while fundamental tie-set matrix B_f satisfies B_f V_b = 0 with orthogonality B_f Q_fᵀ = 0. In nodal/mesh analysis with VCVS, VCCS, CCVS, or CCCS, always write extra constraint equations expressing controlling variables in terms of unknown node voltages or mesh currents.',
                formulaLatex: '\\text{Twigs} = N - 1, \\quad \\text{Links} = B - N + 1, \\quad B_f Q_f^T = 0',
                examTip:
                  'Number of possible spanning trees in a complete graph K_n is n^{n−2}; for a simple loop of n branches, it is n.',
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
                  'When both R_L and X_L vary independently, maximum average power transfers when Z_L = Z_th* = R_th − jX_th, giving P_max = |V_th|² / (8 R_th) (if V_th is peak amplitude; |V_th,rms|² / (4 R_th) if RMS) at 50% efficiency. If only R_L varies (fixed X_L), optimal R_L = √(R_th² + (X_th + X_L)²). Note that if Z_th is inside the source network and source parameters vary, maximize power directly via ∂P/∂R = 0 rather than blindly setting R_L = R_th.',
                formulaLatex: 'Z_L = Z_{th}^* \\implies P_{\\max} = \\frac{|V_{th,\\text{rms}}|^2}{4 R_{th}} = \\frac{|V_{th,\\text{peak}}|^2}{8 R_{th}}',
                examTip:
                  'Check whether source voltage V_s is given as RMS or peak (V_m sin ωt) before using the 4R_th vs 8R_th denominator!',
              },
              {
                id: 'chk-net-4',
                label: 'Sinusoidal steady-state phasors, resonance & Q-factor',
                explanation:
                  'Phasor analysis transforms time derivatives d/dt → jω in AC steady state. At resonance, total input impedance becomes purely real (unity power factor): series RLC resonates at ω₀ = 1/√(LC) with minimum impedance R and voltage magnification V_C = V_L = Q·V_s, while parallel RLC has maximum impedance R_p and current magnification Q·I_s. Half-power bandwidth satisfies BW = ω₀ / Q = ω₂ − ω₁.',
                formulaLatex: '\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Q_{\\text{series}} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}, \\quad BW = \\frac{\\omega_0}{Q}',
                examTip:
                  'For high-Q circuits (Q ≥ 10), half-power frequencies simplify to ω₁,₂ ≈ ω₀ ∓ BW/2; for general Q, ω₀ = √(ω₁ω₂) always holds exactly.',
              },
            ],
            resources: [
              { id: 'res-net-1', title: 'Network Theorems Workbook.pdf', kind: 'pdf', ref: 'PDF Library · NET-01', pages: '22 pages' },
            ],
          },
        ],
      },
      {
        id: 'ch-net-transients',
        subjectId: 'sub-net',
        title: 'Transients, Laplace Networks & Two-Port Parameters',
        order: 2,
        topics: [
          {
            id: 'top-net-rlc',
            subjectId: 'sub-net',
            chapterId: 'ch-net-transients',
            title: 'Transients, Laplace s-Domain & Two-Port Parameters',
            keyFormulaLatex: 'x(t) = x(\\infty) + [x(0^+) - x(\\infty)] e^{-t/\\tau}',
            keyFormulaCaption: 'General first-order natural + forced transient response',
            summary:
              'Initial/final conditions at t = 0⁺, time constants, second-order RLC damping, s-domain models with mutual inductance, and Z, Y, h, ABCD matrices.',
            theoryOverview:
              'Transient analysis determines how storage elements transition between steady states after a switching event. Because finite energy forbids instantaneous jumps in capacitor voltage or inductor current (absent Dirac impulses from capacitor-loop or inductor-cutset switching), v_C(0⁺) = v_C(0⁻) and i_L(0⁺) = i_L(0⁻) govern the initial network state at t = 0⁺.\n\nTransform-domain circuit synthesis converts differential equations into algebraic s-domain networks where C becomes 1/(sC) in series with v_C(0⁻)/s and L becomes sL in series with opposing voltage L i_L(0⁻). For multi-terminal black boxes, Two-Port parameters (Z, Y, h, g, ABCD) summarize port V-I relationships and permit instant evaluation of series, parallel, and cascaded interconnections.',
            keyTakeaways: [
              'In DC steady state, a capacitor acts as an open circuit and an inductor acts as a short circuit; at t = 0⁺, an uncharged capacitor acts as a short and an unenergized inductor acts as an open.',
              'If two capacitors switch directly in parallel (violating KVL), total charge Q = C₁V₁ + C₂V₂ is conserved while total electrostatic energy decreases.',
              'A two-port network is reciprocal iff Z₁₂ = Z₂₁, Y₁₂ = Y₂₁, h₁₂ = −h₂₁, and AD − BC = 1; it is also symmetrical iff Z₁₁ = Z₂₂, Y₁₁ = Y₂₂, Δh = 1, or A = D.',
            ],
            commonPitfalls: [
              'Assuming v_R(0⁺) = v_R(0⁻) or i_C(0⁺) = i_C(0⁻): resistor currents and capacitor currents CAN jump instantaneously at t = 0⁺!',
              'Wrong sign on mutual inductance voltage ±sM I₂: always apply the dot convention (entering currents at both dotted terminals give +M).',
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
                label: 'Time constant tau, second-order RLC & s-domain mutual inductance',
                explanation:
                  'For first-order circuits with DC excitation, x(t) = x(∞) + [x(0⁺) − x(∞)]e^{-t/τ}, where τ = R_th C or L/R_th is computed for the t > 0 topology with independent sources zeroed. Second-order RLC characteristic roots follow s² + 2αs + ω₀² = 0 with α = R/(2L) (series) or 1/(2RC) (parallel); α > ω₀ is overdamped, α = ω₀ critically damped, and α < ω₀ underdamped. Coupled coils with coupling coefficient k = M/√(L₁L₂) reflect effective inductance L_eq = L₁ + L₂ ± 2M.',
                formulaLatex: '\\tau_{RC} = R_{\\text{th}}C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}}, \\quad M = k\\sqrt{L_1 L_2}',
                examTip:
                  'In s-domain networks with initial conditions, always check the polarity of v_C(0⁻)/s (aids current? no, acts as a source maintaining v_C(0⁻)) and L i_L(0⁻).',
              },
              {
                id: 'chk-net-tr3',
                label: 'Two-port Z, Y, h, ABCD interconversions & reciprocity',
                explanation:
                  'Define ports with I₁ entering terminal 1 and I₂ entering terminal 2 (except ABCD which uses −I₂ leaving port 2). Series-connected two-ports add Z-matrices; parallel-connected two-ports add Y-matrices; cascaded two-ports multiply ABCD matrices left-to-right. Lattice, T, and π equivalents map directly between Z and Y via matrix inversion.',
                formulaLatex: '\\begin{bmatrix} V_1 \\\\ I_1 \\end{bmatrix} = \\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} \\begin{bmatrix} V_2 \\\\ -I_2 \\end{bmatrix}, \\quad AD - BC = 1\\text{ (reciprocal)}',
                examTip:
                  'Before adding Z or Y matrices of two interconnected two-ports, run Brune’s test to verify that circulating currents don’t invalidate port isolation (for standard T/π networks without transformers, check symmetry or short-circuit tests).',
              },
            ],
            resources: [
              { id: 'res-net-2', title: 'Two-Port & Laplace Circuits.pdf', kind: 'pdf', ref: 'PDF Library · NET-02', pages: '16 pages' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'sub-sig',
    code: 'SIG',
    title: 'Signals and Systems',
    examWeightPercent: 10,
    overview:
      'Signals and Systems constitutes around 10% of GATE ECE and connects directly to Communications, Control, and Analog Filters. Topics span continuous- and discrete-time signal classifications, LTI system properties & convolution, Fourier Series (CTFS/DTFS), Fourier Transforms (CTFT/DTFT), DFT/FFT, Laplace and Z-transforms with Regions of Convergence (ROC), and Nyquist-Shannon sampling & reconstruction.',
    chapters: [
      {
        id: 'ch-sig-lti',
        subjectId: 'sub-sig',
        title: 'Continuous & Discrete LTI Systems',
        order: 1,
        topics: [
          {
            id: 'top-sig-lti',
            subjectId: 'sub-sig',
            chapterId: 'ch-sig-lti',
            title: 'System Properties, Impulse Response & Convolution',
            keyFormulaLatex: 'y(t) = x(t) * h(t) = \\int_{-\\infty}^{\\infty} x(\\tau)h(t - \\tau)\\,d\\tau',
            keyFormulaCaption: 'Continuous-time LTI convolution integral',
            summary:
              'Energy/power signals, linearity, time-invariance, causality, BIBO stability, impulse response h(t), and continuous/discrete-time convolution.',
            theoryOverview:
              'Signals divide into finite-energy signals (0 < E < ∞, P = 0, typically time-limited or decaying) and finite-power signals (0 < P < ∞, E = ∞, typically periodic or step-like). When an arbitrary input passes through a Linear Time-Invariant (LTI) system, decomposing the input into shifted scaled Dirac impulses immediately yields the output as the convolution of the input with the system’s impulse response h(t) or h[n].\n\nBecause h(t) completely defines an LTI system, fundamental structural guarantees like memorylessness, causality, invertibility, and BIBO stability convert directly from input-output quantifier checks into clean conditions on h(t) alone.',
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
                label: 'Energy/power signals & LTI system property tests',
                explanation:
                  'A signal has total energy E = ∫|x(t)|²dt and average power P = lim_{T→∞} (1/T)∫_{-T/2}^{T/2} |x(t)|²dt. A system is linear iff T{a x₁ + b x₂} = a T{x₁} + b T{x₂}; time-invariant iff delaying input x(t−t₀) produces y(t−t₀); causal iff y(t₀) depends only on x(t) for t ≤ t₀.',
                formulaLatex: 'E = \\int_{-\\infty}^{\\infty}|x(t)|^2 dt, \\quad P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|x(t)|^2 dt',
                examTip:
                  'Non-periodic bounded signals that neither decay nor repeat—or ramp signals x(t)=t—are neither energy nor power signals (E = ∞, P = ∞).',
              },
              {
                id: 'chk-sig-l2',
                label: 'Causality and BIBO stability via impulse response h(t)',
                explanation:
                  'For LTI systems, memorylessness means h(t) = K δ(t). Causality means h(t) = 0 for t < 0. BIBO stability holds if and only if ∫|h(t)|dt < ∞. Two LTI systems in cascade convolve h_eq = h₁ * h₂ (commutative), and an inverse system satisfies h * h_inv = δ.',
                formulaLatex: '\\text{Causal} \\iff h(t)=0 \\; (t<0), \\quad \\text{BIBO} \\iff \\int_{-\\infty}^{\\infty}|h(t)|\\,dt < \\infty',
                examTip:
                  'Remember an ideal integrator h(t) = u(t) is causal and linear, yet UNSTABLE (BIBO unstable) because ∫_0^∞ |u(t)|dt = ∞.',
              },
              {
                id: 'chk-sig-l3',
                label: 'Continuous & discrete convolution + Dirac delta identities',
                explanation:
                  'Dirac impulse sifting gives ∫ x(t)δ(t − t₀)dt = x(t₀) and scaling gives δ(at) = (1/|a|)δ(t). For finite discrete sequences of lengths L₁ and L₂ starting at n₁ and n₂, linear convolution y[n] = x[n]*h[n] has length L₁ + L₂ − 1 and spans [n₁ + n₂, n₁ + n₂ + L₁ + L₂ − 2]. Area under continuous convolution equals (Area of x) × (Area of h).',
                formulaLatex: '\\delta(at - b) = \\frac{1}{|a|}\\delta\\!\\left(t - \\frac{b}{a}\\right), \\quad x(t)\\delta(t - t_0) = x(t_0)\\delta(t - t_0)',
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
        id: 'ch-sig-trans',
        subjectId: 'sub-sig',
        title: 'Transforms & Sampling',
        order: 2,
        topics: [
          {
            id: 'top-sig-ft',
            subjectId: 'sub-sig',
            chapterId: 'ch-sig-trans',
            title: 'Fourier Series & Fourier Transform (CTFT / DTFT / DFT)',
            keyFormulaLatex: 'X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)e^{-j\\omega t}dt',
            keyFormulaCaption: 'Continuous-Time Fourier Transform (CTFT) analysis equation',
            summary:
              'CTFS, DTFS, CTFT, DTFT, DFT/FFT, duality, symmetry, Parseval energy theorem, modulation, and frequency response H(jω).',
            theoryOverview:
              'Periodic signals decompose into discrete harmonics at integer multiples kω₀ = 2πk/T via Fourier Series, whereas aperiodic finite-energy (and power signals via Dirac impulses) expand across a continuous spectrum via the Fourier Transform. Real-valued signals always exhibit Hermitian (conjugate) symmetry in frequency: even magnitude |X(−jω)| = |X(jω)| and odd phase ∠X(−jω) = −∠X(jω).\n\nIn discrete time, periodicity in time makes the DTFS discrete and periodic of period N, while aperiodic discrete sequences produce a continuous 2π-periodic DTFT X(e^{jω}). Sampling X(e^{jω}) at N uniform frequencies yields the N-point DFT, which maps multiplication in frequency to circular convolution in time and computes rapidly in O(N log₂ N) operations via FFT.',
            keyTakeaways: [
              'If x(t) is real & even, X(jω) is real & even; if x(t) is real & odd, X(jω) is purely imaginary & odd.',
              'DC value X(0) equals ∫ x(t)dt, while x(0) = (1/2π)∫ X(jω)dω — huge time-saver in GATE integrals!',
              'Gibbs phenomenon causes a fixed ~9% overshoot near jump discontinuities regardless of how many Fourier Series harmonics are summed.',
            ],
            commonPitfalls: [
              'Forgetting the 1/(2π) scaling factor in Parseval’s theorem or frequency-domain convolution when working in rad/s (ω) instead of Hz (f).',
              'Confusing linear convolution (length L₁ + L₂ − 1) with N-point circular convolution from DFT multiplication when N < L₁ + L₂ − 1 (time-domain aliasing).',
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
                label: 'Frequency-domain representation, group delay & DTFT/DFT',
                explanation:
                  'An LTI system passes eigenfunction e^{jωt} with gain |H(jω)| and phase ∠H(jω). Distortionless transmission requires constant amplitude |H(jω)| = K and linear phase ∠H(jω) = −ωτ_d, yielding constant group delay τ_g = −d∠H(ω)/dω. In discrete time, N-point DFT is X[k] = ∑_{n=0}^{N−1} x[n]W_N^{nk} where W_N = e^{-j2π/N}; radix-2 DIT-FFT requires (N/2)log₂N complex multiplications and N log₂N complex additions.',
                formulaLatex: '\\tau_g(\\omega) = -\\frac{d\\angle H(j\\omega)}{d\\omega}, \\quad X[k] = \\sum_{n=0}^{N-1} x[n]e^{-j\\frac{2\\pi}{N}nk}',
                examTip:
                  'For a real N-point sequence, DFT obeys conjugate symmetry X[N − k] = X*[k], so X[0] and X[N/2] (for even N) are purely real.',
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
                label: 'Convolution theorem (linear & circular)',
                explanation:
                  'Because complex exponentials are LTI eigenfunctions, time-domain convolution y(t) = x(t)*h(t) converts to spectral multiplication Y(jω) = X(jω)H(jω). Conversely, multiplying signals in time x₁(t)x₂(t) convolves their spectra: (1/2π)[X₁(jω)*X₂(jω)], or simply X₁(f)*X₂(f) in Hertz. For DFT, multiplying X[k]H[k] computes N-point circular convolution.',
                formulaLatex: 'x(t)*h(t) \\leftrightarrow X(j\\omega)H(j\\omega), \\quad x_1(t)x_2(t) \\leftrightarrow \\frac{1}{2\\pi}[X_1(j\\omega)*X_2(j\\omega)]',
                examTip:
                  'The bandwidth of product x₁(t)x₂(t) equals the SUM of their individual bandwidths B₁ + B₂ (important for sampling rate questions!).',
              },
              {
                id: 'chk-ft-6',
                label: "Parseval's theorem (CTFT, CTFS & DFT)",
                explanation:
                  'Parseval’s theorem expresses energy conservation across time and frequency domains: E = ∫|x(t)|²dt = (1/2π)∫|X(jω)|²dω = ∫|X(f)|²df. For periodic signals (CTFS), average power P = ∑|c_k|². For an N-point DFT, ∑|x[n]|² = (1/N)∑|X[k]|².',
                formulaLatex: '\\int_{-\\infty}^{\\infty}|x(t)|^2dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X(j\\omega)|^2d\\omega, \\quad \\sum_{n=0}^{N-1}|x[n]|^2 = \\frac{1}{N}\\sum_{k=0}^{N-1}|X[k]|^2',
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
            id: 'top-sig-laplace-z',
            subjectId: 'sub-sig',
            chapterId: 'ch-sig-trans',
            title: 'Laplace Transform, Z-Transform & Sampling',
            keyFormulaLatex: 'X(z) = \\sum_{n=-\\infty}^{\\infty} x[n]z^{-n}, \\quad f_s \\ge 2 f_{\\max}',
            keyFormulaCaption: 'Bilateral Z-transform and Nyquist-Shannon sampling criterion',
            summary:
              'Region of Convergence (ROC), pole-zero stability criteria, initial/final value theorems, unilateral transforms, and aliasing/bandpass sampling.',
            theoryOverview:
              'Laplace and Z-transforms generalize Fourier analysis to unstable and exponentially growing signals using complex frequency variables s = σ + jω and z = re^{jω}. The imaginary axis s = jω maps onto the unit circle |z| = 1 via z = e^{sT_s}. Because causal right-sided and anti-causal left-sided sequences can yield identical algebraic rational expressions, specifying the Region of Convergence (ROC) is mandatory to invert a bilateral transform uniquely.\n\nThe Nyquist-Shannon Sampling Theorem connects continuous signals to discrete processing: sampling a baseband signal limited to f_max at f_s > 2f_max prevents spectral replicas from overlapping (aliasing), enabling lossless reconstruction through an ideal low-pass filter of cutoff f_s/2.',
            keyTakeaways: [
              'An LTI system is both causal and BIBO stable iff all poles lie strictly in the left-half s-plane (Re(s) < 0) or strictly inside the unit circle (|z| < 1).',
              'Final Value Theorem holds ONLY if all poles of sX(s) have strictly negative real parts (or all poles of (1−z⁻¹)X(z) lie inside |z| < 1).',
              'The ROC of a rational transform never contains any poles and is always bounded by poles or extends to infinity.',
            ],
            commonPitfalls: [
              'Applying Final Value Theorem blindly to oscillating poles on the jω-axis (e.g., X(s) = ω/(s² + ω²)): FVT gives 0, which is WRONG because sin(ωt) has no limit!',
              'Computing Nyquist rate for bandpass signals as 2(f_H − f_L) blindly—that only holds when f_H is an integer multiple of bandwidth B = f_H − f_L; otherwise use the exact floor formula.',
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
                formulaLatex: 'x(0^+) = \\lim_{s\\to\\infty} sX(s), \\quad x(\\infty) = \\lim_{s\\to 0} sX(s)',
                examTip:
                  'When X(s) is improper (degree of numerator ≥ denominator), perform polynomial long division before applying Initial Value Theorem.',
              },
              {
                id: 'chk-lz-3',
                label: 'Nyquist sampling rate, aliasing & band-pass sampling',
                explanation:
                  'A real low-pass signal with maximum frequency f_m requires f_s ≥ 2f_m (Nyquist interval T_s = 1/(2f_m)). When undersampled (f_s < 2f_m), frequency f folds to |f − k f_s| inside [0, f_s/2]. For a bandpass signal spanning [f_L, f_H] with bandwidth B = f_H − f_L, minimum non-aliasing rate is f_s,min = 2 f_H / k where k = ⌊f_H / B⌋.',
                formulaLatex: 'f_{s,\\min\\text{ (BP)}} = \\frac{2 f_H}{k}, \\quad k = \\left\\lfloor \\frac{f_H}{f_H - f_L} \\right\\rfloor',
                examTip:
                  'For composite signals like x(t) = sinc(100t) + sinc²(50t), evaluate the highest cutoff across each term and take max(f_max); for products, sum the bandwidths.',
              },
            ],
            resources: [
              { id: 'res-lz-1', title: 'ROC & Sampling Summary.pdf', kind: 'pdf', ref: 'PDF Library · SIG-03', pages: '15 pages' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'sub-ed',
    code: 'ED',
    title: 'Electronic Devices',
    examWeightPercent: 10,
    overview:
      'Electronic Devices accounts for ~10% of GATE ECE and relies on physical intuition backed by exact quantitative formulas. Core subjects include Semiconductor Energy Bands, Intrinsic/Extrinsic Fermi Levels, Carrier Drift-Diffusion & Hall Effect, Excess Carrier Continuity Equations, PN Junction Electrostatics & Special Diodes (Zener, Tunnel, LED, Solar Cell), BJT Physics, and MOS Capacitor / MOSFET Device Characteristics.',
    chapters: [
      {
        id: 'ch-ed-semi',
        subjectId: 'sub-ed',
        title: 'Semiconductor Physics & Carrier Transport',
        order: 1,
        topics: [
          {
            id: 'top-ed-carriers',
            subjectId: 'sub-ed',
            chapterId: 'ch-ed-semi',
            title: 'Energy Bands, Carrier Transport, Continuity & Hall Effect',
            keyFormulaLatex: 'n \\cdot p = n_i^2, \\quad J_n = q\\mu_n n E + q D_n \\frac{dn}{dx}',
            keyFormulaCaption: 'Mass action law and electron drift-diffusion current density',
            summary:
              'Direct vs indirect bandgaps, Fermi-Dirac distribution, Einstein relation, drift, diffusion, Hall effect, and continuity equation.',
            theoryOverview:
              'Electronic properties of silicon (indirect bandgap E_g ≈ 1.12 eV at 300 K) and GaAs (direct bandgap E_g ≈ 1.42 eV, enabling efficient LED/laser radiative recombination) stem from energy bands and Fermi-Dirac occupancy statistics. Under thermal equilibrium, the product of electron and hole densities stays locked at n·p = n_i², while charge neutrality balances ionized donors/acceptors against mobile carriers.\n\nOutside equilibrium, current moves via electric-field drift (proportional to mobility μ) and concentration-gradient diffusion (proportional to diffusivity D), coupled universally by the Einstein relation D/μ = kT/q. Continuity equations enforce carrier conservation under optical generation and exponential recombination over characteristic diffusion length L = √(Dτ).',
            keyTakeaways: [
              'In thermal equilibrium across ANY junction or non-uniformly doped region, the Fermi level E_F is flat (constant) everywhere, and built-in electric field satisfies E = (1/q) dE_i/dx.',
              'At 300 K, thermal voltage V_T = kT/q ≈ 25.85 mV (usually taken as 25 mV or 26 mV as stated in the problem); silicon n_i ≈ 1.5 × 10¹⁰ cm⁻³.',
              'Note the sign difference in diffusion currents: J_n,diff = +q D_n (dn/dx) whereas J_p,diff = −q D_p (dp/dx).',
            ],
            commonPitfalls: [
              'Assuming n ≈ N_D when doping N_D is tiny or temperature is very high where n_i becomes comparable to N_D—always use exact quadratic neutrality n = (N_D−N_A)/2 + √[((N_D−N_A)/2)² + n_i²].',
              'Forgetting that hole mobility μ_p is ~2.5–3× lower than electron mobility μ_n in silicon, making p-type sheet resistance higher for equal doping.',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-ed-1',
                label: 'Energy bands, effective mass, Fermi level & mass action law',
                explanation:
                  'In non-degenerate semiconductors, n = N_c exp[−(E_c − E_F)/kT] = n_i exp[(E_F − E_i)/kT] and p = n_i exp[(E_i − E_F)/kT], immediately yielding np = n_i² = N_c N_v exp(−E_g/kT). Adding donors N_D pushes E_F closer to E_c; raising temperature pushes E_F back toward intrinsic midgap E_i as n_i grows rapidly as T^{3/2} exp(−E_g/2kT).',
                formulaLatex: 'n = n_i e^{(E_F - E_i)/kT}, \\quad p = n_i e^{(E_i - E_F)/kT}, \\quad n\\cdot p = n_i^2',
                examTip:
                  'Compensated silicon containing both N_D and N_A obeys net doping N_eff = |N_D − N_A|; when N_D = N_A, the sample behaves intrinsically at n = p = n_i (though mobility drops due to ionized impurity scattering).',
              },
              {
                id: 'chk-ed-2',
                label: 'Drift, diffusion, Einstein relation & Hall coefficient',
                explanation:
                  'Total conductivity is σ = q(nμ_n + pμ_p) and resistivity ρ = 1/σ. In a Hall bar carrying current I_x under magnetic field B_z, Lorentz force builds transverse Hall voltage V_H = (I_x B_z R_H) / t along y. Hall coefficient R_H = −1/(qn) for strongly n-type and +1/(qp) for strongly p-type, letting you extract carrier type, concentration, and mobility μ = σ|R_H| simultaneously.',
                formulaLatex: '\\frac{D}{\\mu} = \\frac{kT}{q}, \\quad R_H = \\frac{E_y}{J_x B_z} \\approx -\\frac{1}{qn}\\text{ (n-type)}',
                examTip:
                  'In an open-circuited non-uniformly doped bar in equilibrium, total current is zero, so drift and diffusion balance exactly: E(x) = −(V_T / n(x)) dn/dx.',
              },
              {
                id: 'chk-ed-3',
                label: 'Continuity equation, excess carrier lifetime & quasi-Fermi levels',
                explanation:
                  'Under steady-state low-level injection (Δp ≪ n₀), the minority-carrier continuity equation simplifies to D_p (d²Δp/dx²) = Δp / τ_p, yielding exponential decay Δp(x) = Δp(0) e^{−x/L_p} with diffusion length L_p = √(D_p τ_p). After turning off uniform illumination at t = 0, excess carriers decay in time as Δp(t) = Δp(0) e^{−t/τ_p}. Quasi-Fermi levels E_Fn and E_Fp split under bias or illumination such that n·p = n_i² exp[(E_Fn − E_Fp)/kT].',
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
        id: 'ch-ed-devices',
        subjectId: 'sub-ed',
        title: 'PN Junctions, Special Diodes, BJT & MOSFET Physics',
        order: 2,
        topics: [
          {
            id: 'top-ed-mos',
            subjectId: 'sub-ed',
            chapterId: 'ch-ed-devices',
            title: 'PN Junction, Special Diodes, BJT & MOSFET Device Physics',
            keyFormulaLatex: 'I_D = \\frac{1}{2}\\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_T)^2(1 + \\lambda V_{DS})',
            keyFormulaCaption: 'MOSFET saturation drain current with channel-length modulation',
            summary:
              'Built-in potential, depletion width & capacitance, Zener/Tunnel/LED/Solar devices, BJT gain & Early effect, MOS C-V, and MOSFET regimes.',
            theoryOverview:
              'Joining p-type and n-type regions creates a space-charge depletion region stripped of free carriers, generating an internal electric field that peaks at the metallurgical junction x = 0 with |E_max| = q N_D x_n / ε_s = 2(V_bi + V_R)/W. Under forward bias, minority carrier injection dominates diffusion capacitance C_d = τ_T I_D / V_T; under reverse bias, widening W controls junction capacitance C_j = ε_s A / W.\n\nBipolar Junction Transistors amplify current through minority carrier diffusion across a narrow base (α ≈ sech(W_B/L_B), β = α/(1−α)), modulated by Early base-width narrowing. MOSFETs modulate surface inversion charge electrostatically across gate oxide C_ox = ε_ox / t_ox, transitioning from linear triode behavior to pinch-off current saturation at V_DS = V_GS − V_T.',
            keyTakeaways: [
              'Total depletion width W lies predominantly on the lightly doped side since N_A x_p = N_D x_n; for a p⁺-n junction, W ≈ √(2ε_s(V_bi+V_R)/(qN_D)).',
              'High-frequency MOS C-V stays at minimum C_min = (C_ox || C_dep,max) in strong inversion because slow thermal generation cannot supply inversion electrons at MHz speeds.',
              'Increasing temperature decreases silicon diode forward drop V_D at roughly −2 mV/°C while doubling reverse saturation current I₀ roughly every +10 °C.',
            ],
            commonPitfalls: [
              'Using 1/C² vs V_R plots incorrectly: for an abrupt step junction, 1/C_j² is linear in V_R with x-intercept −V_bi and slope proportional to 1/N_sub.',
              'Forgetting that reverse source-body bias V_SB > 0 INCREASES NMOS threshold voltage V_T via body effect.',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-ed-m1',
                label: 'PN junction electrostatics, built-in potential & depletion/diffusion C',
                explanation:
                  'Built-in barrier V_bi = V_T ln(N_A N_D / n_i²). Poisson’s equation integrates space charge ρ(x) to a triangular electric-field profile peaking at the junction. Depletion capacitance C_j = ε_s A / W varies as (V_bi + V_R)^{-1/2} for abrupt junctions and (V_bi + V_R)^{-1/3} for linearly graded junctions.',
                formulaLatex: 'V_{bi} = V_T \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right), \\quad W = \\sqrt{\\frac{2\\epsilon_s}{q}\\left(\\frac{1}{N_A}+\\frac{1}{N_D}\\right)(V_{bi}+V_R)}',
                examTip:
                  'Peak electric field inside an abrupt junction is E_max = −2(V_bi + V_R)/W; breakdown occurs when |E_max| hits critical field E_crit.',
              },
              {
                id: 'chk-ed-m2',
                label: 'Zener vs Avalanche breakdown, Tunnel diode, LED & Solar cell',
                explanation:
                  'Zener breakdown (< ~5 V, heavily doped narrow depletion) arises from quantum tunneling and has a negative temperature coefficient of V_Z; Avalanche breakdown (> ~7 V, lightly doped) stems from impact ionization and has a positive TC. Tunnel diodes (degenerate p⁺-n⁺) exhibit negative differential resistance (NDR) in forward bias. Solar cells operate in the 4th quadrant (I_sc, V_oc) with fill factor FF = (V_m I_m)/(V_oc I_sc).',
                formulaLatex: 'V_{oc} \\approx V_T \\ln\\left(1 + \\frac{I_L}{I_0}\\right), \\quad \\eta = \\frac{FF \\cdot V_{oc} I_{sc}}{P_{\\text{in}}}',
                examTip:
                  'LED photon emission wavelength follows λ(μm) = 1.24 / E_g(eV) strictly for direct-bandgap semiconductors.',
              },
              {
                id: 'chk-ed-m3',
                label: 'BJT physics (operating modes, alpha/beta, Early effect)',
                explanation:
                  'Forward-active mode (EBJ forward, CBJ reverse) injects emitter carriers into a narrow lightly doped base so α_F = I_C / I_E ≈ 1 − (W_B² / 2L_B²), giving large β = α/(1−α). Raising V_CE widens the CBJ depletion layer into the base (Early effect), shrinking effective base width, increasing I_C with finite output resistance r_o = (V_A + V_CE)/I_C, and reducing base-width storage delay.',
                formulaLatex: 'I_C = I_S e^{V_{BE}/V_T}\\left(1 + \\frac{V_{CE}}{V_A}\\right), \\quad \\beta = \\frac{\\alpha}{1 - \\alpha}',
                examTip:
                  'In saturation (both EBJ and CBJ forward biased), I_C < β I_B and forced β_forced = I_C / I_B < β_F.',
              },
              {
                id: 'chk-ed-m4',
                label: 'MOS capacitor C-V curves, MOSFET I-V & body effect',
                explanation:
                  'For a p-body MOS capacitor: V_G < V_FB causes hole accumulation (C = C_ox); V_FB < V_G < V_T creates depletion (series C_ox and C_dep); V_G > V_T forms strong inversion when band bending ψ_s = 2φ_F. Threshold V_T = V_FB + 2φ_F + √(2ε_s q N_A (2φ_F + V_SB))/C_ox shifts up with substrate bias V_SB via body coefficient γ. In MOSFET triode (V_DS < V_GS − V_T), I_D = μ_n C_ox (W/L)[(V_GS − V_T)V_DS − V_DS²/2]; at pinch-off V_DS ≥ V_GS − V_T, I_D saturates.',
                formulaLatex: '\\Delta V_T = \\gamma\\left(\\sqrt{2\\phi_F + V_{SB}} - \\sqrt{2\\phi_F}\\right), \\quad \\gamma = \\frac{\\sqrt{2\\epsilon_s q N_A}}{C_{ox}}',
                examTip:
                  'Notice how low-frequency MOS C-V rises back to C_ox in inversion, whereas high-frequency C-V remains pinned at C_min!',
              },
            ],
            resources: [
              { id: 'res-ed-2', title: 'MOSFET & PN Physics.pdf', kind: 'pdf', ref: 'PDF Library · ED-02', pages: '21 pages' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'sub-ac',
    code: 'AC',
    title: 'Analog Circuits',
    examWeightPercent: 10,
    overview:
      'Analog Circuits represents ~10% of GATE ECE and bridges device physics with circuit topology intuition. Essential topics cover Diode Wave-Shaping & Regulators (clippers, clampers, rectifiers, Zener), BJT/MOSFET DC Biasing & Small-Signal Amplifiers (CE/CS/CC/CG/CB), Current Mirrors & Differential Pairs, Miller Frequency Response, Feedback Topologies, Sinusoidal Oscillators, and Linear/Nonlinear Op-Amp Applications.',
    chapters: [
      {
        id: 'ch-ac-amp',
        subjectId: 'sub-ac',
        title: 'Diode Circuits, BJT/MOS Amplifiers & Op-Amps',
        order: 1,
        topics: [
          {
            id: 'top-ac-diode',
            subjectId: 'sub-ac',
            chapterId: 'ch-ac-amp',
            title: 'Diode Clippers, Clampers, Rectifiers & Zener Regulators',
            keyFormulaLatex: 'V_{\\text{ripple,pp}} \\approx \\frac{I_L}{f_{\\text{ripple}} C}, \\quad P_Z = V_Z I_Z',
            keyFormulaCaption: 'Capacitor-filtered rectifier peak-to-peak ripple and Zener dissipation',
            summary:
              'Piecewise-linear diode analysis, half/full-wave rectifiers, peak inverse voltage (PIV), Zener line/load regulation, and voltage multipliers.',
            theoryOverview:
              'Piecewise-linear diode models simplify nonlinear exponential junctions into ON (constant V_γ drop, 0.7 V for Si or 0 V ideal) and OFF (open circuit) states. Clippers slice waveform peaks beyond reference thresholds without altering DC offset, whereas clampers charge a series capacitor during one half-cycle to shift the entire AC waveform vertically so one peak locks at a chosen DC reference.\n\nPower supply rectifiers convert sinusoidal AC into pulsating DC whose ripple amplitude scales inversely with filter capacitance C and ripple frequency (f_in for half-wave, 2f_in for full-wave). Zener shunt regulators maintain constant load voltage V_Z across varying supply V_in and load R_L provided reverse current stays within [I_Z,min, I_Z,max].',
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
                  'When two or more diodes connect to common nodes, start by finding the highest-anode / lowest-cathode diode most likely to conduct first. Once a diode turns ON with ideal or V_γ drop, clamp its node potential and re-check remaining diodes; if a supposedly ON diode turns out to require negative forward current, flip its assumption and re-solve.',
                formulaLatex: '\\text{ON}: V_D = V_\\gamma,\\; I_D > 0 \\quad \\mid \\quad \\text{OFF}: I_D = 0,\\; V_D < V_\\gamma',
                examTip:
                  'For piecewise transfer characteristics V_o vs V_in, solve breakpoint voltages where each diode is right at V_D = V_γ with I_D = 0.',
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
          {
            id: 'top-ac-bjt-mos',
            subjectId: 'sub-ac',
            chapterId: 'ch-ac-amp',
            title: 'Small-Signal Amplifiers, Mirrors, Diff Pairs & Feedback',
            keyFormulaLatex: 'A_{vf} = \\frac{A_v}{1 + A_v \\beta}, \\quad f_T = \\frac{g_m}{2\\pi(C_{gs}+C_{gd})}',
            keyFormulaCaption: 'Closed-loop feedback gain and MOSFET unity-gain cutoff frequency',
            summary:
              'DC biasing, hybrid-pi small-signal models, CE/CS/CC/CG stages, current mirrors, differential pairs, Miller theorem, and 4 feedback topologies.',
            theoryOverview:
              'BJT and MOSFET amplifier analysis decouples into a DC biasing step (setting collector/drain current and confirming active/saturation region) followed by a linearized AC small-signal model around the Q-point. Transconductance g_m = I_C/V_T (BJT) or 2I_D/(V_GS − V_T) (MOSFET) governs forward gain, while r_o = V_A/I_C or 1/(λI_D) sets finite output resistance. Current mirrors replicate reference currents using matched V_BE or V_GS, and differential pairs reject common-mode interference while amplifying differential signals.\n\nAt high frequencies, parasitic capacitances C_π/C_μ (or C_gs/C_gd) introduce poles—especially C_gd/C_μ magnified by the Miller factor (1 − A_v) across inverting stages. Negative feedback exchanges open-loop gain for wider bandwidth, lower distortion, and predictable input/output impedance scaling.',
            keyTakeaways: [
              'CE/CS amplifiers provide high inverting voltage gain; CC/CD (source/emitter follower) give unity-less-than-1 non-inverting gain and low R_out ≈ 1/g_m; CB/CG give low R_in ≈ 1/g_m and wide bandwidth (no Miller effect).',
              'Series mixing at input increases R_in by (1 + Aβ); shunt mixing decreases R_in by (1 + Aβ). Voltage (shunt) sampling decreases R_out by (1 + Aβ); current (series) sampling increases R_out by (1 + Aβ).',
              'For a differential pair with tail current I_EE and finite tail resistance R_SS, CMRR ≈ g_m R_SS (symmetric) or 2 g_m R_SS.',
            ],
            commonPitfalls: [
              'Forgetting to account for Early resistance r_o when computing gain of current-mirror-loaded stages (A_v = −g_m (r_on || r_op)).',
              'Forgetting that bypass capacitor C_E short-circuits emitter degeneration R_E ONLY in AC midband—it remains open at DC!',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-ac-1',
                label: 'DC operating point (Q-point) and bias stability',
                explanation:
                  'For BJT voltage-divider bias, find Thevenin base voltage V_BB and resistance R_BB, compute I_B = (V_BB − 0.7)/[R_BB + (β+1)R_E], and confirm V_CE > 0.2 V. For MOSFET biasing, assume saturation first, solve quadratic I_D = ½k(V_GS − V_T)², discard any root with V_GS < V_T, and verify V_DS ≥ V_GS − V_T.',
                formulaLatex: 'g_m^{\\text{BJT}} = \\frac{I_C}{V_T}, \\quad r_\\pi = \\frac{\\beta}{g_m}, \\quad g_m^{\\text{MOS}} = \\sqrt{2\\mu_n C_{ox}\\frac{W}{L}I_D}',
                examTip:
                  'In a self-biased MOSFET with gate connected to drain (V_DG = 0), V_DS = V_GS > V_GS − V_T (for V_T > 0), guaranteeing saturation automatically!',
              },
              {
                id: 'chk-ac-2',
                label: 'CE/CS/CC/CG stages, current mirrors & differential pairs',
                explanation:
                  'Deactivate DC supplies (V_CC → GND, current sources → open) and short coupling/bypass capacitors to draw the midband AC circuit. With unbypassed emitter/source resistor R_s, effective transconductance drops to G_m = g_m / (1 + g_m R_s) while output impedance looking into collector/drain rises to r_o(1 + g_m R_s). In differential pairs, draw the half-circuit with virtual ground at the tail for differential input and doubled tail resistor 2R_SS for common-mode input.',
                formulaLatex: 'A_{vd} = -g_m R_D, \\quad A_{cm} = -\\frac{g_m R_D}{1 + 2 g_m R_{SS}}, \\quad R_{\\text{out,cascode}} \\approx g_{m2} r_{o2} r_{o1}',
                examTip:
                  'Looking into the source/emitter of a transistor with grounded gate/base sees ~1/g_m (ignoring r_o); looking into the drain/collector sees high impedance.',
              },
              {
                id: 'chk-ac-3',
                label: 'Miller theorem and dominant pole frequency response',
                explanation:
                  'Miller’s theorem splits any bridging admittance Y_f connected across a node pair with voltage gain K = V₂/V₁ into input admittance Y_1 = Y_f(1 − K) and output admittance Y_2 = Y_f(1 − 1/K). For an inverting CE/CS stage with large negative gain A_v, input capacitance balloons to C_in = C_gs + C_gd(1 + |A_v|), forming the dominant high-frequency pole. Overall upper 3-dB cutoff estimates via Open-Circuit Time Constants: ω_H ≈ 1 / ∑ R_i0 C_i.',
                formulaLatex: 'C_{M,\\text{in}} = C_{gd}(1 - A_v), \\quad \\omega_H \\approx \\frac{1}{\\sum_i R_{i0} C_i}, \\quad \\omega_L \\approx \\sum_j \\frac{1}{R_{j\\infty} C_j}',
                examTip:
                  'Because C_gd creates an RHP zero at s = +g_m/C_gd in CS/CE stages, Miller split accurately gives the dominant pole only—not the RHP zero.',
              },
              {
                id: 'chk-ac-4',
                label: 'Four negative feedback topologies & Barkhausen stability',
                explanation:
                  'Identify feedback topology by checking input mixing (series if KVL loop subtracts V_f; shunt if KCL node subtracts I_f) and output sampling (voltage/shunt if V_o = 0 kills feedback; current/series if I_o = 0 kills feedback). For open-loop analysis with loading, break the loop carefully to extract β and loaded A. Sinusoidal oscillators employ positive feedback satisfying Barkhausen’s criteria |Aβ(jω₀)| = 1 and ∠Aβ(jω₀) = 0°/360°.',
                formulaLatex: 'R_{if} = R_i(1 + A\\beta)^{\\pm 1}, \\quad R_{of} = R_o(1 + A\\beta)^{\\pm 1}',
                examTip:
                  'RC phase-shift oscillator (3 identical RC sections) oscillates at ω₀ = 1/(√6 RC) with required inverting gain |A_v| ≥ 29.',
              },
            ],
            resources: [
              { id: 'res-ac-1', title: 'Small Signal Amplifier Guide.pdf', kind: 'pdf', ref: 'PDF Library · AC-01', pages: '28 pages' },
            ],
          },
          {
            id: 'top-ac-opamp',
            subjectId: 'sub-ac',
            chapterId: 'ch-ac-amp',
            title: 'Op-Amp Applications, Filters & Oscillators',
            keyFormulaLatex: 'SR = \\left.\\frac{dV_o}{dt}\\right|_{\\max} = 2\\pi f_{\\max} V_p',
            keyFormulaCaption: 'Op-amp slew rate and full-power bandwidth constraint',
            summary:
              'Virtual short analysis, finite gain/GBW, slew rate, instrumentation amplifiers, integrators, Schmitt trigger hysteresis, and 555 timers.',
            theoryOverview:
              'When an Op-Amp operates under negative feedback without output saturation, huge open-loop gain A₀ forces differential input voltage V₊ − V₋ = V_o/A₀ → 0 (the virtual short), while infinite input impedance forces I₊ = I₋ = 0. These two rules rapidly solve inverting, non-inverting, summing, difference, instrumentation, integrator, differentiator, and active Sallen-Key filter topologies.\n\nPractical Op-Amps deviate from ideal behavior through finite Gain-Bandwidth Product (GBW = A_cl × f_3dB = constant for internally compensated single-pole Op-Amps), input offset voltage V_os, bias currents, and maximum output Slew Rate SR. Under positive feedback, the Op-Amp snaps regeneratively to ±V_sat rails, creating Schmitt triggers with crisp hysteresis thresholds and astable multivibrators.',
            keyTakeaways: [
              'NEVER assume V₊ = V₋ when an Op-Amp has ONLY positive feedback or runs open-loop as a comparator—its output saturates at +V_sat or −V_sat.',
              'For finite single-pole open-loop gain A(s) = A₀ω_p/(s + ω_p), closed-loop bandwidth expands by (1 + A₀β) while closed-loop DC gain shrinks by (1 + A₀β), keeping GBW constant.',
              'In a 3-Op-Amp instrumentation amplifier, differential gain is (1 + 2R₁/R_G)(R₃/R₂) and common-mode gain is ideally zero.',
            ],
            commonPitfalls: [
              'Computing output offset voltage of an inverting amplifier as −(R_f/R_1)V_os instead of +(1 + R_f/R_1)V_os (noise gain applies to V_os!).',
              'Ignoring op-amp rail saturation when solving linear feedback equations: always verify |V_o| ≤ V_sat.',
            ],
            weightage: 'High',
            checklist: [
              {
                id: 'chk-ac-op1',
                label: 'Virtual short, finite gain A₀, offset & instrumentation amp',
                explanation:
                  'If open-loop gain A₀ is finite, replace virtual short with V_o = A₀(V₊ − V₋) and solve KCL at the inverting terminal: ideal closed-loop gain G_ideal modifies to G_actual = G_ideal / (1 + 1/(A₀β)) where β = R₁/(R₁ + R_f) for both inverting and non-inverting stages. To cancel bias current offset error, add compensating resistor R_comp = R₁ || R_f on the non-inverting input.',
                formulaLatex: 'A_{cl} = \\frac{A_{cl,\\text{ideal}}}{1 + \\frac{1}{A_0 \\beta}}, \\quad \\beta = \\frac{R_1}{R_1 + R_f}',
                examTip:
                  'Notice that feedback factor β is identical for inverting and non-inverting Op-Amp circuits sharing the same R₁ and R_f!',
              },
              {
                id: 'chk-ac-op2',
                label: 'Slew rate, gain-bandwidth product & active integrators',
                explanation:
                  'For small signals, 3-dB closed-loop bandwidth f_3dB = GBW / (1 + R_f/R_1). For large sinusoids V_p sin(2πft), avoiding triangular slew-rate distortion requires 2πfV_p ≤ SR. An ideal inverting integrator gives V_o(s) = −V_in(s)/(sRC); adding feedback resistor R_f parallel to C prevents DC offset runaway by placing a low-frequency pole at 1/(2πR_f C).',
                formulaLatex: 'f_{3\\text{dB}} = \\beta \\cdot \\text{GBW}, \\quad f_{\\max} = \\frac{SR}{2\\pi V_p}',
                examTip:
                  'Take the MINIMUM of small-signal f_3dB and full-power slew-rate frequency f_max when asked for distortion-free maximum sinusoidal frequency.',
              },
              {
                id: 'chk-ac-op3',
                label: 'Schmitt trigger hysteresis, Wien-bridge & 555 timer',
                explanation:
                  'In a non-inverting Schmitt trigger with V_o ∈ {+V_sat, −V_sat}, switching thresholds are V_UTP = +(R₁/R₂)V_sat and V_LTP = −(R₁/R₂)V_sat (hysteresis width ΔV = 2(R₁/R₂)V_sat). Wien-bridge oscillator oscillates at f₀ = 1/(2πRC) where the lead-lag network has 0° phase and attenuation 1/3, requiring 1 + R_f/R_1 = 3. An astable 555 timer oscillates with T_high = 0.693(R_A + R_B)C and T_low = 0.693 R_B C.',
                formulaLatex: 'f_0 = \\frac{1}{2\\pi RC}, \\quad \\frac{R_f}{R_1} = 2, \\quad f_{555} = \\frac{1.44}{(R_A + 2R_B)C}',
                examTip:
                  'In an inverting Schmitt trigger, thresholds equal ±β V_sat = ±[R₁/(R₁+R₂)]V_sat rather than ±(R₁/R₂)V_sat.',
              },
            ],
            resources: [
              { id: 'res-ac-2', title: 'Op-Amp & Active Filters.pdf', kind: 'pdf', ref: 'PDF Library · AC-02', pages: '17 pages' },
            ],
          },
        ],
      },
    ],
  },
];
