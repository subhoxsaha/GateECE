import type { Subject } from '../types';

export const SUBJECT_EM: Subject = {
  id: 'sub-em',
  code: 'EM',
  title: 'Engineering Mathematics',
  examWeightPercent: 13,
  overview:
    'Engineering Mathematics carries roughly 13% weightage in GATE ECE and serves as the analytical backbone for Circuits, Signals, Control, Communications, and Electromagnetics. Built from absolute fundamentals—number sets, matrices, limits, and elementary probability—all the way up to eigenvalues, multivariable vector integral theorems, contour residues, partial differential equations, Random Variables, and Runge-Kutta numerical solvers.',
  chapters: [
    {
      id: 'ch-em-la',
      subjectId: 'sub-em',
      title: 'Foundations & Linear Algebra',
      order: 1,
      topics: [
        {
          id: 'top-em-foundations',
          subjectId: 'sub-em',
          chapterId: 'ch-em-la',
          title: 'Complex Numbers, Matrix Basics, Determinants & Rank',
          keyFormulaLatex: 'z = r e^{j\\theta} = r(\\cos\\theta + j\\sin\\theta), \\quad \\det(AB) = \\det(A)\\det(B)',
          keyFormulaCaption: 'Polar Euler representation and determinant multiplicativity',
          summary:
            'Zero-to-hero algebraic foundations: Argand plane, De Moivre roots, matrix operations, row-echelon rank, and matrix inverses.',
          theoryOverview:
            'Every engineering domain begins with complex phasors and matrix systems. A complex number z = x + jy lives in the 2D Argand plane with magnitude r = √(x² + y²) and phase θ = atan2(y, x). Euler’s identity e^{jθ} = cosθ + j sinθ turns rotation and powers into arithmetic (De Moivre’s theorem), letting you extract nth roots of unity symmetrically around a circle.\n\nMatrices organize linear transformations and multi-node circuit equations into rectangular arrays. Determinants measure signed volume scaling and immediately flag singular (non-invertible) matrices whenever det(A) = 0. Row-reduction (Gaussian elimination) transforms any matrix into row-echelon form, exposing its true rank—the count of independent equations.',
          keyTakeaways: [
            'Multiplying by j rotates any vector counterclockwise by 90°; dividing by j multiplies by −j (−90°).',
            'Square matrix A is invertible iff det(A) ≠ 0, iff rank(A) = n, iff all columns (and rows) are linearly independent.',
            'Row operations (swapping rows, scaling a row by nonzero k, adding multiples of one row to another) preserve the solution set of Ax = b and rank(A).',
          ],
          commonPitfalls: [
            'Using atan(y/x) blindly without checking quadrant signs: −1 − j lies in Quadrant III (θ = −135° or 225°), not +45°.',
            'Assuming matrix multiplication commutes: in general AB ≠ BA, and (AB)ᵀ = Bᵀ Aᵀ reverses order.',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-em-f1',
              label: 'Argand plane, Euler form, De Moivre theorem & nth roots',
              explanation:
                'Addition and subtraction are simplest in rectangular form (x + jy), whereas multiplication, division, powers, and roots simplify dramatically in polar form r∠θ. By De Moivre’s theorem, (r∠θ)ⁿ = rⁿ ∠(nθ), and z^{1/n} produces n distinct roots equally spaced by 2π/n radians at angles (θ + 2πk)/n for k = 0, 1, …, n−1.',
              formulaLatex: 'z^{1/n} = r^{1/n} e^{j(\\theta + 2\\pi k)/n}, \\quad k = 0, 1, \\dots, n-1',
              examTip:
                'Compute arg(z) accurately by plotting (x, y) on the Argand axes first before reading principal value θ ∈ (−π, π].',
            },
            {
              id: 'chk-em-f2',
              label: 'Matrix types, transpose, Hermitian conjugate & trace',
              explanation:
                'Real matrices classify as symmetric (Aᵀ = A), skew-symmetric (Aᵀ = −A), or orthogonal (AᵀA = I). Complex matrices replace transpose with conjugate transpose Aᴴ = (A*)ᵀ: Hermitian (Aᴴ = A), skew-Hermitian (Aᴴ = −A), and unitary (AᴴA = I). Trace tr(A) sums diagonal elements and obeys cyclic invariance tr(AB) = tr(BA).',
              formulaLatex: '(AB)^T = B^T A^T, \\quad (AB)^H = B^H A^H, \\quad \\text{tr}(AB) = \\text{tr}(BA)',
              examTip:
                'The diagonal elements of any Hermitian matrix are strictly real, and those of any skew-Hermitian matrix are strictly zero or purely imaginary.',
            },
            {
              id: 'chk-em-f3',
              label: 'Determinant properties, cofactors & adjoint inverse',
              explanation:
                'Swapping two rows or columns negates det(A); multiplying one row by k scales det(A) by k; adding a scalar multiple of one row to another leaves det(A) unchanged. Cofactor expansion yields A⁻¹ = adj(A)/det(A), and A·adj(A) = det(A)I implies det(adj(A)) = det(A)^{n−1}.',
              formulaLatex: 'A^{-1} = \\frac{\\text{adj}(A)}{\\det(A)}, \\quad \\det(\\text{adj}(A)) = (\\det A)^{n-1}',
              examTip:
                'For triangular or block-triangular matrices, det(A) equals simply the product of main-diagonal entries (or product of diagonal block determinants).',
            },
            {
              id: 'chk-em-f4',
              label: 'Gaussian elimination, row-echelon form & matrix rank',
              explanation:
                'Rank(A) equals the number of non-zero pivot rows after Gauss elimination, which matches the order of the largest non-vanishing square minor. Rank never exceeds min(m, n), satisfies rank(AᵀA) = rank(A), and obeys Sylvester’s rank inequality for products.',
              formulaLatex: '\\text{rank}(A^T A) = \\text{rank}(A) = \\text{rank}(A^T)',
              examTip:
                'Adding a constant matrix whose rows are all proportional contributes at most 1 to rank—subtract rows quickly before computing determinants!',
            },
          ],
          resources: [
            { id: 'res-em-f1', title: 'Algebra & Complex Basics.pdf', kind: 'pdf', ref: 'PDF Library · EM-00', pages: '12 pages' },
          ],
        },
        {
          id: 'top-em-eigen',
          subjectId: 'sub-em',
          chapterId: 'ch-em-la',
          title: 'Vector Spaces, Systems of Equations & Eigenvalues',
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
      title: 'Single- & Multi-Variable Calculus',
      order: 2,
      topics: [
        {
          id: 'top-em-calc-single',
          subjectId: 'sub-em',
          chapterId: 'ch-em-calc',
          title: 'Limits, Continuity, Mean Value Theorems & Taylor Series',
          keyFormulaLatex: 'f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x-a)^n',
          keyFormulaCaption: 'Taylor series expansion around point x = a',
          summary:
            'Limits, continuity, differentiability, L’Hôpital rule, Rolle/Lagrange/Cauchy mean value theorems, Taylor/Maclaurin series, and maxima/minima.',
          theoryOverview:
            'Differential calculus studies local behavior around a point. Continuity at x₀ demands finite equal left-hand and right-hand limits matching f(x₀), whereas differentiability is stronger—requiring smooth matching tangent slopes from both sides. Indeterminate limits (0/0, ∞/∞, 1^∞) simplify cleanly through L’Hôpital’s rule or leading-order Maclaurin expansions.\n\nMean Value Theorems bridge discrete interval differences to instantaneous derivatives, guaranteeing stationary or secant-parallel points inside (a, b). In optimization, second-order derivative tests and Lagrange multipliers identify unconstrained and constrained extrema across functions of one or more variables.',
          keyTakeaways: [
            'L’Hôpital’s rule applies strictly to 0/0 or ∞/∞ indeterminate forms; rewrite 0·∞, ∞−∞, and 1^∞ forms first (via exp(lim g·(f−1)) for 1^∞).',
            'For 2D stationary points (∇f = 0) with r = f_xx, s = f_xy, t = f_yy: rt − s² > 0 & r > 0 gives a local minimum; rt − s² > 0 & r < 0 gives a local maximum; rt − s² < 0 gives a saddle point.',
            'Differentiability at x₀ implies continuity at x₀, but continuity alone does NOT guarantee differentiability (e.g., |x| at x = 0).',
          ],
          commonPitfalls: [
            'Evaluating global extrema on a closed interval [a, b] without checking boundary endpoints f(a) and f(b) alongside interior critical points.',
            'Applying Euler’s homogeneous function theorem without checking homogeneity degree n first (x ∂u/∂x + y ∂u/∂y = n·u).',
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
              label: 'Limits, Taylor/Maclaurin series & partial derivatives',
              explanation:
                'Standard Maclaurin series for eˣ, sin x, cos x, ln(1+x), and (1+x)ⁿ resolve indeterminate limits and function approximations far faster than repeated L’Hôpital differentiation. For multivariable z = f(x(t), y(t)), the chain rule sums partial rates dz/dt = (∂f/∂x)(dx/dt) + (∂f/∂y)(dy/dt).',
              formulaLatex: '\\lim_{x\\to a} f(x)^{g(x)}\\text{ }(1^\\infty) = \\exp\\!\\left(\\lim_{x\\to a} g(x)[f(x)-1]\\right)',
              examTip:
                'The 1^∞ limit shortcut exp(lim g(x)[f(x)−1]) solves classic GATE exponential limits in under 20 seconds.',
            },
          ],
          resources: [
            { id: 'res-em-cs1', title: 'Engineering Calculus Notes.pdf', kind: 'pdf', ref: 'PDF Library · EM-04', pages: '16 pages' },
          ],
        },
        {
          id: 'top-em-integrals',
          subjectId: 'sub-em',
          chapterId: 'ch-em-calc',
          title: 'Definite Integrals, Gamma/Beta & Multiple Integrals',
          keyFormulaLatex: '\\int\\!\\int_R f(x,y)\\,dx\\,dy = \\int\\!\\int_{R\'} f(x(u,v), y(u,v))\\,|\\det J|\\,du\\,dv',
          keyFormulaCaption: 'Jacobian transformation for double and triple integrals',
          summary:
            'Properties of definite integrals, Leibniz differentiation under the integral sign, improper Gamma/Beta integrals, and Jacobian coordinate transforms.',
          theoryOverview:
            'Integral calculus generalizes area, mass, probability normalization, and flux accumulation. Symmetry tricks (even/odd parity around 0 and King’s property ∫_a^b f(x)dx = ∫_a^b f(a+b−x)dx) collapse formidable trig and exponential integrals in two lines. Improper integrals handle unbounded domains using Gamma Γ(n) and Beta B(m,n) special functions.\n\nMultiple integrals generalize area and volume sums to 2D and 3D curved boundaries. Changing order of integration swaps slicing axes over the same geometric region, while Jacobian determinants J = ∂(x,y)/∂(u,v) transform messy Cartesian circles or spheres cleanly into polar, cylindrical, and spherical coordinates.',
          keyTakeaways: [
            'King’s Property: ∫_a^b f(x)dx = ∫_a^b f(a + b − x)dx frequently turns numerator expressions into constants when added to the original integral.',
            'Leibniz Rule differentiates variable limits cleanly: d/dx ∫_{g(x)}^{h(x)} f(t)dt = f(h(x))h′(x) − f(g(x))g′(x).',
            'Essential Gamma identity: Γ(n) = (n−1)!, Γ(1/2) = √π, and Beta link B(m,n) = Γ(m)Γ(n)/Γ(m+n).',
          ],
          commonPitfalls: [
            'Omitting the Jacobian factor r (polar/cylindrical) or r² sinθ (spherical) when changing double/triple integral variables.',
            'Applying even/odd integral shortcuts on asymmetric limits like [−2, 3] instead of [−a, +a].',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-em-in1',
              label: 'Definite integral symmetries, King’s rule & Leibniz theorem',
              explanation:
                'Over symmetric interval [−a, a], odd functions integrate to 0 and even functions integrate to 2∫_0^a f(x)dx. For limits depending on x, Leibniz’s rule yields ∂/∂x ∫_{g(x)}^{h(x)} F(x,t)dt = F(x,h(x))h′(x) − F(x,g(x))g′(x) + ∫ (∂F/∂x)dt.',
              formulaLatex: '\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx',
              examTip:
                'Always check if f(a+b−x) + f(x) cancels out to a constant on [a, b] before attempting substitution.',
            },
            {
              id: 'chk-em-in2',
              label: 'Improper integrals, Gamma/Beta functions & Wallis formula',
              explanation:
                'Gamma function Γ(n) = ∫_0^∞ x^{n−1}e^{-x}dx obeys Γ(n+1) = nΓ(n) and Γ(1/2) = √π. Beta function B(m,n) = ∫_0^1 x^{m−1}(1−x)^{n−1}dx = 2∫_0^{π/2} sin^{2m−1}θ cos^{2n−1}θ dθ simplifies trig power integrals instantaneously.',
              formulaLatex: '\\int_0^{\\infty} x^{n-1}e^{-x}dx = \\Gamma(n), \\quad B(m,n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}',
              examTip:
                'Substitute x² = t in Gaussian integrals ∫_0^∞ xᵏ e^{−ax²}dx to convert directly into Gamma( (k+1)/2 ).',
            },
            {
              id: 'chk-em-in3',
              label: 'Double/triple integrals, order change & Jacobians',
              explanation:
                'Reversing the order of integration in ∫∫ f(x,y) dx dy requires sketching the bounding curves to derive the new limits accurately. Coordinate changes multiply the differential element by |det J|: r dr dθ in polar, r dr dφ dz in cylindrical, and r² sinθ dr dθ dφ in spherical.',
              formulaLatex: 'dx\\,dy = r\\,dr\\,d\\theta, \\quad dx\\,dy\\,dz = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi',
              examTip:
                'To find the area of an arbitrary closed region bounded by curves, simply set integrand f(x,y) = 1 inside ∫∫ dx dy.',
            },
          ],
          resources: [
            { id: 'res-em-in1', title: 'Multiple & Improper Integrals.pdf', kind: 'pdf', ref: 'PDF Library · EM-04B', pages: '12 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-em-vec',
      subjectId: 'sub-em',
      title: 'Vector Calculus',
      order: 3,
      topics: [
        {
          id: 'top-em-vec-calc',
          subjectId: 'sub-em',
          chapterId: 'ch-em-vec',
          title: 'Gradient, Divergence, Curl & Integral Theorems',
          keyFormulaLatex: '\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S}',
          keyFormulaCaption: 'Stokes Theorem relating line circulation to curl surface flux',
          summary:
            'Vector algebra, scalar/vector fields, gradient, divergence, curl, directional derivatives, line/surface/volume integrals, Green, Gauss divergence, and Stokes theorems.',
          theoryOverview:
            'Vector calculus provides the differential and integral operators behind all of Electromagnetics. Starting from dot products (projections) and cross products (oriented area/torque), scalar and vector fields assign magnitudes or directions to every point in 3D space. The gradient ∇φ converts a scalar potential into a normal vector pointing toward maximum spatial rate of change. The divergence ∇·F measures net outward flux per unit infinitesimal volume (sources minus sinks), whereas the curl ∇×F measures local rotational circulation density around an axis given by the right-hand rule.\n\nThe three fundamental integral theorems—Green’s, Stokes’, and Gauss’s Divergence Theorem—are multidimensional generalizations of the Fundamental Theorem of Calculus. They trade boundary integrals (closed curves or closed surfaces) for higher-dimensional interior integrals of curl or divergence.',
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
              label: 'Gauss divergence, Green & Stokes surface-volume transforms',
              explanation:
                'Gauss Divergence Theorem states ∯_S F·dS = ∭_V (∇·F) dV for any closed outward-oriented surface enclosing volume V. Stokes’ Theorem equates closed-curve circulation ∮_C F·dr to ∬_S (∇×F)·dS over ANY open spanning surface S sharing boundary C. Green’s theorem states ∮_C (M dx + N dy) = ∬_R (∂N/∂x − ∂M/∂y) dx dy in the xy-plane.',
              formulaLatex: '\\oiint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_V (\\nabla \\cdot \\mathbf{F})\\,dV',
              examTip:
                'By Stokes’ theorem, any two open surfaces S₁ and S₂ sharing the same boundary curve C carry identical curl flux ∬(∇×F)·dS.',
            },
          ],
          resources: [
            { id: 'res-em-3', title: 'Vector Calculus Theorems.pdf', kind: 'pdf', ref: 'PDF Library · EM-02', pages: '11 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-em-complex',
      subjectId: 'sub-em',
      title: 'Complex Variables',
      order: 4,
      topics: [
        {
          id: 'top-em-complex',
          subjectId: 'sub-em',
          chapterId: 'ch-em-complex',
          title: 'Analytic Functions, Laurent Series & Contour Integration',
          keyFormulaLatex: '\\oint_C f(z)\\,dz = 2\\pi j \\sum \\text{Res}(f, z_k)',
          keyFormulaCaption: 'Cauchy Residue Theorem for closed counterclockwise contours',
          summary:
            'Analytic functions, Cauchy-Riemann equations, harmonic conjugates, Taylor/Laurent series, poles, and residue integration.',
          theoryOverview:
            'Complex analysis forms the theoretical foundation of Laplace transforms, Z-transforms, Nyquist stability contours, and inverse transform integrals. A complex function f(z) = u(x,y) + jv(x,y) is analytic at z₀ if its derivative exists across an entire open neighborhood of z₀—forcing u and v to satisfy the Cauchy-Riemann equations and Laplace’s harmonic equation ∇²u = ∇²v = 0.\n\nContour integrals in the complex plane exhibit topological invariance: deforming a closed path without crossing singularities leaves the integral unchanged. Singularities inside a contour are isolated via Laurent series expansions containing negative powers (z − z₀)⁻ⁿ, where the coefficient c₋₁ of (z − z₀)⁻¹ is the residue determining the closed-loop integral.',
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
                'Around an isolated singularity z₀, a Laurent series expands f(z) = ∑_{n=0}^∞ a_n (z−z₀)ⁿ + ∑_{n=1}^∞ b_n (z−z₀)⁻ⁿ. No negative powers (removable singularity, e.g. sin(z)/z at 0); finite N negative terms (pole of order N); infinitely many negative powers (essential singularity, e.g. e^{1/z} at 0). Different annular regions produce distinct Laurent series for the same f(z).',
              formulaLatex: 'f(z) = \\sum_{n=-\\infty}^{\\infty} c_n (z - z_0)^n, \\quad \\text{Res}(f, z_0) = c_{-1}',
              examTip:
                'When expanding 1/[(z−1)(z−2)] in an annulus 1 < |z| < 2, expand 1/(z−1) in negative powers of z and 1/(z−2) in positive powers of z.',
            },
            {
              id: 'chk-em-cx3',
              label: 'Cauchy Integral Formula & Residue Theorem',
              explanation:
                'Cauchy’s Integral Formula evaluates ∮_C f(z)/(z − z₀)ⁿ⁺¹ dz = (2πj / n!) f⁽ⁿ⁾(z₀) when f is analytic inside C and z₀ lies strictly inside C. More generally, the Residue Theorem sums residues across all enclosed poles, using order-m pole formula Res = [1/(m−1)!] lim_{z→z₀} d^{m−1}/dz^{m−1} [(z−z₀)ᵐ f(z)].',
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
      id: 'ch-em-de',
      subjectId: 'sub-em',
      title: 'Differential Equations (ODE & PDE)',
      order: 5,
      topics: [
        {
          id: 'top-em-ode',
          subjectId: 'sub-em',
          chapterId: 'ch-em-de',
          title: 'Ordinary & Partial Differential Equations',
          keyFormulaLatex: 'y(x) = y_h(x) + y_p(x), \\quad \\frac{dy}{dx} + P(x)y = Q(x)',
          keyFormulaCaption: 'Superposition of homogeneous and particular solutions for linear ODEs',
          summary:
            'First-order linear/exact/Bernoulli ODEs, higher-order constant-coefficient & Cauchy-Euler ODEs, Wronskian, and 1D wave/heat/Laplace PDEs.',
          theoryOverview:
            'Differential equations model dynamic energy exchange across RLC networks, semiconductor carrier diffusion, and wave propagation along transmission lines. A linear ODE satisfies superposition: its general solution decomposes into a homogeneous (natural/zero-input) solution governed by initial conditions and a particular (forced/steady-state) solution driven by external excitation.\n\nSecond-order constant-coefficient equations convert differentiation into algebraic characteristic roots r₁, r₂ whose sign and imaginary parts determine exponential decay, critical damping, or oscillatory ringing. Variable-coefficient Cauchy-Euler equations reduce to constant coefficients under x = eᵗ, while linear second-order PDEs split cleanly into elliptic, parabolic, and hyperbolic physical regimes.',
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
              label: 'First-order linear, exact, Bernoulli & integrating factors',
              explanation:
                'Separable equations isolate x and y on opposite sides. Exact equations M(x,y)dx + N(x,y)dy = 0 satisfy ∂M/∂y = ∂N/∂x and integrate directly to ∫M dx + ∫(N terms free of x) dy = C. Standard linear first-order equations y′ + P(x)y = Q(x) multiply through by integrating factor μ(x) = exp(∫ P(x)dx) to collapse the LHS into (μy)′.',
              formulaLatex: '\\mu(x) = e^{\\int P(x)\\,dx}, \\quad y\\mu(x) = \\int Q(x)\\mu(x)\\,dx + C',
              examTip:
                'Check if an equation is linear in x(y) (i.e., dx/dy + P(y)x = Q(y)) whenever it looks nonlinear in y(x).',
            },
            {
              id: 'chk-em-od2',
              label: 'Second-order homogeneous, Cauchy-Euler & particular solutions',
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
      ],
    },
    {
      id: 'ch-em-prob-num',
      subjectId: 'sub-em',
      title: 'Probability, Statistics & Numerical Methods',
      order: 6,
      topics: [
        {
          id: 'top-em-prob',
          subjectId: 'sub-em',
          chapterId: 'ch-em-prob-num',
          title: 'Probability, Random Variables & Sampling Statistics',
          keyFormulaLatex: 'P(A|B) = \\frac{P(B|A)P(A)}{P(B)}, \\quad \\text{Var}(X) = E[X^2] - (E[X])^2',
          keyFormulaCaption: 'Bayes theorem and variance identity for random variables',
          summary:
            'Counting axioms, conditional probability, Bayes theorem, Binomial/Poisson/Exponential/Uniform/Normal distributions, joint RVs, and CLT.',
          theoryOverview:
            'Probability and random variables underpin both Engineering Mathematics and Digital Communications (AWGN noise, MAP/ML detection, and bit-error bounds). Events form sample-space sets measured by Kolmogorov axioms P(S)=1 and finite additivity, while random variables map outcomes onto real numbers governed by cumulative distribution functions F_X(x) and probability densities f_X(x).\n\nExpectation acts as a linear operator, whereas variance measures spread and scales quadratically under constant multipliers. Jointly distributed variables encode correlation ρ_XY and conditional expectation, converging under large sample sums to Gaussian statistics via the Central Limit Theorem.',
          keyTakeaways: [
            'For independent random variables, E[XY] = E[X]E[Y] and Var(aX ± bY) = a²Var(X) + b²Var(Y) — variances ALWAYS add even when subtracting variables.',
            'Covariance Cov(X,Y) = E[XY] − E[X]E[Y], and correlation coefficient satisfies −1 ≤ ρ_XY ≤ +1.',
            'Mean, median, and mode coincide for symmetric distributions such as Gaussian and Uniform.',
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
              label: 'Joint distributions, functions of RVs & sample statistics',
              explanation:
                'Marginal PDF integrates out the other variable: f_X(x) = ∫ f_{XY}(x,y)dy; conditional PDF f_{Y|X}(y|x) = f_{XY}(x,y)/f_X(x). Under strictly monotonic transformation Y = g(X), f_Y(y) = f_X(x) / |g′(x)| summed over inverse roots. Sample variance uses (N−1) Bessel correction for unbiased estimation.',
              formulaLatex: 'f_Y(y) = \\sum_k \\frac{f_X(x_k)}{|g\'(x_k)|}, \\quad \\rho_{XY} = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y}',
              examTip:
                'Sum of independent Normal RVs X₁ ~ N(μ₁, σ₁²) and X₂ ~ N(μ₂, σ₂²) is always Gaussian with mean μ₁±μ₂ and variance σ₁² + σ₂².',
            },
          ],
          resources: [
            { id: 'res-em-4', title: 'Probability & RV Reference.pdf', kind: 'pdf', ref: 'PDF Library · EM-03', pages: '18 pages' },
          ],
        },
        {
          id: 'top-em-numerical',
          subjectId: 'sub-em',
          chapterId: 'ch-em-prob-num',
          title: 'Numerical Methods: Root Finding, Quadrature & ODE Solvers',
          keyFormulaLatex: 'x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}, \\quad y_{n+1} = y_n + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)',
          keyFormulaCaption: 'Newton-Raphson root iteration and classical RK4 step',
          summary:
            'Bisection, Regula-Falsi, Secant, Newton-Raphson, LU/Gauss-Seidel linear solvers, Trapezoidal & Simpson rules, and Euler/RK2/RK4 ODE integration.',
          theoryOverview:
            'Numerical methods solve algebraic equations, definite integrals, and differential systems lacking closed-form expressions. Bracketing methods (Bisection, Regula-Falsi) guarantee convergence whenever continuous f(a)f(b) < 0, whereas open methods (Newton-Raphson, Secant) converge much faster locally—quadratic order 2 for simple roots in Newton-Raphson—at the risk of diverging near flat derivatives.\n\nNumerical quadrature replaces integrands with piecewise Lagrange polynomials: Trapezoidal (linear, degree-1 exact) and Simpson’s 1/3 (quadratic/cubic, degree-3 exact) rules. Iterative linear solvers like Gauss-Seidel guarantee convergence when the coefficient matrix is strictly diagonally dominant.',
          keyTakeaways: [
            'Orders of convergence: Bisection = 1 (linear, halving error each step), Secant = 1.618 (golden ratio), Newton-Raphson = 2 (quadratic for simple roots; drops to 1 for multiple roots).',
            'Simpson’s 1/3 rule requires an EVEN number of equal subintervals (n = 2, 4, 6, …), whereas Simpson’s 3/8 rule requires multiples of 3.',
            'Gauss-Seidel updates use newly computed x_i^{(k+1)} immediately within the same sweep, converging faster than Jacobi whenever strictly diagonally dominant.',
          ],
          commonPitfalls: [
            'Mixing up n (number of subintervals) with n+1 (number of data points) when applying Simpson’s 1/3 rule!',
            'Using Newton-Raphson near a local extremum f′(x_n) ≈ 0 where the tangent line shoots far away from the root.',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-em-num1',
              label: 'Bisection, Regula-Falsi, Secant & Newton-Raphson root finding',
              explanation:
                'Bisection guarantees error ≤ (b−a)/2ⁿ after n steps. Regula-Falsi keeps opposite-sign bracket endpoints while stepping along the secant chord. Newton-Raphson iterates x_{n+1} = x_n − f(x_n)/f′(x_n); Secant avoids analytic f′ by approximating slope from the last two iterates.',
              formulaLatex: 'n \\ge \\left\\lceil \\log_2\\!\\left(\\frac{b - a}{\\epsilon}\\right) \\right\\rceil\\text{ (Bisection)}, \\quad p_{\\text{NR}} = 2',
              examTip:
                'When estimating N^{1/k} via Newton-Raphson on f(x) = xᵏ − N, the update simplifies cleanly; for √N it is x_{n+1} = 0.5(x_n + N/x_n).',
            },
            {
              id: 'chk-em-num2',
              label: 'Trapezoidal, Simpson 1/3 & Simpson 3/8 numerical integration',
              explanation:
                'Trapezoidal rule sums (h/2)[y₀ + y_n + 2∑y_interior] with O(h²) global error and exactness for degree ≤ 1 polynomials. Simpson’s 1/3 rule uses (h/3)[y₀ + y_n + 4∑y_odd + 2∑y_even] with O(h⁴) error and exactness up to degree 3 (cubic!). Simpson’s 3/8 uses (3h/8)[y₀ + 3y₁ + 3y₂ + y₃].',
              formulaLatex: '\\int_{x_0}^{x_n} y\\,dx \\approx \\frac{h}{3}\\left[(y_0 + y_n) + 4\\sum_{\\text{odd}} y_i + 2\\sum_{\\text{even}} y_i\\right]',
              examTip:
                'If a GATE question integrates a cubic polynomial ax³ + bx² + cx + d using Simpson’s 1/3 rule over just 2 subintervals, the numerical answer is EXACT!',
            },
            {
              id: 'chk-em-num3',
              label: 'LU decomposition, Gauss-Seidel & Euler / RK2 / RK4 ODE steps',
              explanation:
                'LU factorization decomposes A = LU for repeated right-hand sides via forward/back substitution. Explicit Euler y_{n+1} = y_n + h f(x_n, y_n) has local error O(h²) and global error O(h). Heun’s RK2 averages endpoint slopes, and RK4 weights midpoint slopes doubly for O(h⁴) global accuracy.',
              formulaLatex: 'y_{n+1} = y_n + h f(x_n, y_n)\\text{ (Euler)}, \\quad |a_{ii}| > \\sum_{j\\ne i}|a_{ij}|\\text{ (Diagonally dominant)}',
              examTip:
                'Check strict diagonal dominance row-by-row first before iterating Gauss-Seidel; reordering rows can often restore diagonal dominance.',
            },
          ],
          resources: [
            { id: 'res-em-num1', title: 'Numerical Methods Handbook.pdf', kind: 'pdf', ref: 'PDF Library · EM-07', pages: '11 pages' },
          ],
        },
      ],
    },
  ],
};
