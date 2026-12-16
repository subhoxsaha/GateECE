import type { Subject } from '../types';

export const SUBJECT_GA: Subject = {
  id: 'sub-ga',
  code: 'GA',
  title: 'General Aptitude',
  examWeightPercent: 15,
  overview:
    'General Aptitude carries a guaranteed 15% of total GATE ECE marks (15 marks out of 100: five 1-mark and five 2-mark questions) and consistently delivers the highest return per minute invested. Structured cleanly across all four official GATE pillars: Verbal Aptitude, Quantitative Aptitude, Analytical Aptitude, and Spatial Aptitude.',
  chapters: [
    {
      id: 'ch-ga-verbal',
      subjectId: 'sub-ga',
      title: 'Verbal Aptitude',
      order: 1,
      topics: [
        {
          id: 'top-ga-verbal',
          subjectId: 'sub-ga',
          chapterId: 'ch-ga-verbal',
          title: 'Grammar, Vocabulary, Analogies, Sentence Completion & Reading Inference',
          keyFormulaLatex: '\\text{Only A are B} \\iff \\text{All B are A} \\quad (B \\subseteq A)',
          keyFormulaCaption: 'Strict logical quantifier translation in verbal deduction',
          summary:
            'Subject-verb agreement, tenses, articles/prepositions, root/prefix vocabulary, word analogies, discourse-marker sentence completion, and strictly passage-bound reading inference.',
          theoryOverview:
            'Verbal Aptitude tests precision in English grammar, contextual vocabulary, and logical reading comprehension without requiring arcane literary trivia. Grammar errors almost always hide inside intervening prepositional phrases ("A box of resistors IS missing", not "are"), collective vs distributive subjects ("Neither X nor Y + singular verb"), dangling modifiers, and mismatched conditional tenses.\n\nContextual completion relies on reading discourse pivot markers—contrast pivots (although, notwithstanding, whereas, albeit) vs cause/reinforcement pivots (consequently, hence, moreover). Reading comprehension demands strict logical discipline: distinguish statements directly entailed by the passage from plausible-sounding external assumptions.',
          keyTakeaways: [
            'Match verb agreement strictly with the TRUE head noun, stripping away parenthetical phrases ("as well as", "along with", "together with").',
            'In analogy pairs A : B :: C : D, write a precise directional predicate sentence ("A is used to measure B" or "A is the lack of B") before checking options.',
            'Eliminate reading-comprehension options containing extreme unstated absolutes ("always", "never", "solely") unless explicitly proved in the paragraph.',
          ],
          commonPitfalls: [
            'Misreading "Only engineers can apply" as "All engineers can apply"—it actually means "All applicants are engineers"!',
            'Confusing "affect" (verb: to influence) vs "effect" (noun: result; or verb: to bring about), and "fewer" (countable items) vs "less" (uncountable quantity).',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-ga-v1',
              label: 'Basic English grammar: agreement, tenses, modifiers & prepositions',
              explanation:
                'With "Neither A nor B" or "Either A or B", verb agrees with the CLOSER noun B; with "A number of X", use plural verb, whereas "The number of X" takes a singular verb. Ensure third-conditional counterfactuals follow "If X had happened, Y would have occurred".',
              formulaLatex: '\\text{The number of [X]} + \\text{singular verb}, \\quad \\text{A number of [X]} + \\text{plural verb}',
              examTip:
                'Watch dangling participles right after opening commas: "Walking into the lab, the oscilloscope was on" erroneously implies the oscilloscope was walking!',
            },
            {
              id: 'chk-ga-v2',
              label: 'Contextual vocabulary, roots/prefixes & word analogies',
              explanation:
                'Break unfamiliar GRE/GATE words into Latin/Greek morphemes (bene=good, mal=bad, circum=around, equi=equal, pan=all) and check charge/connotation polarity (+ / − / neutral) against the sentence tone. Confirm grammatical part-of-speech alignment across analogy pairs (noun:verb vs adj:noun).',
              examTip:
                'In two-blank sentence completion, test the second blank FIRST whenever one half has a tighter logical clue!',
            },
            {
              id: 'chk-ga-v3',
              label: 'Narrative sequencing, critical inference & assumption checks',
              explanation:
                'Critical reasoning arguments contain Premises → (Unstated Assumption) → Conclusion. Negation test verifies whether a candidate assumption is truly necessary: if negating it destroys the conclusion, it is a valid assumption. Never infer beyond what the evidence logically supports.',
              examTip:
                'Always prefer conclusions tightly scoped to the passage over sweeping general statements.',
            },
          ],
          resources: [
            { id: 'res-ga-v1', title: 'Verbal Grammar & Inference.pdf', kind: 'pdf', ref: 'PDF Library · GA-02', pages: '10 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ga-quant',
      subjectId: 'sub-ga',
      title: 'Quantitative Aptitude',
      order: 2,
      topics: [
        {
          id: 'top-ga-core',
          subjectId: 'sub-ga',
          chapterId: 'ch-ga-quant',
          title: 'Numbers, Percentages, Ratios, Time-Work-Speed, Series & Mensuration',
          keyFormulaLatex: '\\text{Speed}_{\\text{avg}} = \\frac{2 v_1 v_2}{v_1 + v_2}, \\quad \\text{Net }\\% = a + b + \\frac{ab}{100}',
          keyFormulaCaption: 'Harmonic mean speed over equal distances and successive percent rule',
          summary:
            'Divisibility, unit digits, LCM/HCF remainders, percentages & profit/loss, weighted alligation mixtures, time-work rates, relative speed & clocks, AP/GP/logs, and 2D/3D mensuration.',
          theoryOverview:
            'Quantitative Aptitude rewards structural speed and arithmetic accuracy over memorized formula clutter. Number-theory questions test Euler/Fermat remainders, cyclicity of last digits (repeats every ≤ 4 powers), factorial trailing zeros (∑ ⌊n/5ᵏ⌋), and ratio/proportion scaling.\n\nWork, pipes, and speed problems linearize instantly by converting completion times into additive rates (1/T_A + 1/T_B) or setting total work equal to LCM of individual durations. Algebraic progressions (AP, GP), logarithmic identities, and mensuration (similar-triangle scaling area ∝ L² and volume ∝ L³) round out reliable 2-mark numerical scoring.',
          keyTakeaways: [
            'Equal distances at speeds v₁ and v₂ yield harmonic mean average speed 2v₁v₂/(v₁+v₂); equal durations at v₁ and v₂ yield arithmetic mean (v₁+v₂)/2.',
            'Raising a quantity by +x% and subsequently dropping by −x% ALWAYS yields a net LOSS of x²/100 %!',
            'Scaling all linear dimensions of ANY 2D/3D shape by factor k scales perimeter by k, surface area by k², and volume by k³.',
          ],
          commonPitfalls: [
            'Assuming equal average speed is (v₁ + v₂)/2 over round-trip equal distances—harmonic mean 2v₁v₂/(v₁+v₂) is strictly smaller whenever v₁ ≠ v₂!',
            'Miscomputing clock hand angle: hour hand also moves 0.5° per minute, giving |30H − 5.5M| (take smaller reflex/acute angle ≤ 180° if asked for acute angle!).',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ga-1',
              label: 'Divisibility, cyclicity, remainders & LCM/HCF',
              explanation:
                'Last digit cycles repeat every 4 powers for {2, 3, 7, 8}, every 2 powers for {4, 9}, and never change for {0, 1, 5, 6}. Number of trailing zeros in n! equals ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + … Remainder problems decompose modulo coprime factors or Fermat’s Little Theorem a^{p−1} ≡ 1 (mod p).',
              formulaLatex: '\\#\\text{Zeros}(n!) = \\sum_{k\\ge 1} \\left\\lfloor \\frac{n}{5^k} \\right\\rfloor, \\quad \\text{LCM}(a,b)\\cdot\\text{HCF}(a,b) = ab',
              examTip:
                'Checking remainders mod 9 (digital root) or mod 11 eliminates obviously wrong large numerical MCQ options in seconds!',
            },
            {
              id: 'chk-ga-2',
              label: 'Percentages, profit/loss, interest & weighted alligation',
              explanation:
                'Successive percentage shifts +a% and +b% compound to (a + b + ab/100)%. Compound interest grows as P(1 + r/100)ⁿ; difference between 2-year CI and SI equals P(r/100)². Alligation rule finds mixture proportion instantly: ratio of (cheap quantity) : (expensive quantity) = (P_exp − P_mean) : (P_mean − P_cheap).',
              formulaLatex: 'CI_2 - SI_2 = P\\!\\left(\\frac{r}{100}\\right)^2, \\quad \\frac{Q_1}{Q_2} = \\frac{V_2 - V_{\\text{avg}}}{V_{\\text{avg}} - V_1}',
              examTip:
                'To convert fraction changes fast: +25% (= +1/4) requires −20% (= −1/5) to return cleanly to the original baseline!',
            },
            {
              id: 'chk-ga-3',
              label: 'Time-work, pipes, relative speed, boats & clock angles',
              explanation:
                'Assign total work as LCM of all worker durations to compute whole-number daily efficiencies directly without fractions. Opposite directions add relative speed (v₁ + v₂); same direction subtracts (|v₁ − v₂|). Clock minute and hour hands coincide every 65(5/11) minutes and form angle |30H − (11/2)M|.',
              formulaLatex: '|\\theta_{\\text{clock}}| = \\left|30H - \\frac{11}{2}M\\right|, \\quad t_{\\text{cross}} = \\frac{L_1 + L_2}{v_{\\text{rel}}}',
              examTip:
                'In train-crossing-platform problems, distance traveled equals train length + platform length; crossing a stationary pole covers train length alone.',
            },
            {
              id: 'chk-ga-4',
              label: 'Progressions (AP/GP), logarithms & 2D/3D mensuration',
              explanation:
                'AP sum S_n = (n/2)[2a + (n−1)d]; GP infinite sum S_∞ = a/(1−r) (|r| < 1). Logarithms satisfy log_b(x) = ln(x)/ln(b) and a^{log_a x} = x. Key volumes: sphere (4/3)πr³, cone (1/3)πr²h (curved surface πrl where l = √(r² + h²)), and cylinder πr²h.',
              formulaLatex: 'S_\\infty = \\frac{a}{1 - r}\\;(|r|<1), \\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h, \\; A_{\\text{curved,cone}} = \\pi r\\sqrt{r^2+h^2}',
              examTip:
                'Unwrapping a cone’s curved lateral surface forms a flat circular sector of radius l (slant height) and arc angle θ = 2πr / l radians!',
            },
          ],
          resources: [
            { id: 'res-ga-1', title: 'GATE GA 15-Mark Strategy.pdf', kind: 'pdf', ref: 'PDF Library · GA-01', pages: '12 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ga-analytical',
      subjectId: 'sub-ga',
      title: 'Analytical Aptitude',
      order: 3,
      topics: [
        {
          id: 'top-ga-analytical',
          subjectId: 'sub-ga',
          chapterId: 'ch-ga-analytical',
          title: 'Logic Deduction, Combinatorics, Venn Sets & Data Interpretation',
          keyFormulaLatex: '\\binom{n + r - 1}{r - 1}\\text{ (stars & bars)}, \\quad |A\\cup B\\cup C| = \\sum|A_i| - \\sum|A_i\\cap A_j| + |A\\cap B\\cap C|',
          keyFormulaCaption: 'Non-negative integer partition count and 3-set inclusion-exclusion',
          summary:
            'Truth-tellers/liars, linear/circular seating & blood relations, Venn syllogisms, permutations & combinations, discrete probability, and bar/pie/table Data Interpretation.',
          theoryOverview:
            'Analytical Aptitude bridges verbal statements and exact discrete math. Logical deduction problems (seating arrangements, blood relations, conditional statements p → q ≡ ¬q → ¬p, syllogisms) solve cleanly via truth tables, directed relationship trees, and Venn overlap diagrams—avoiding intuitive leaps not forced by EVERY valid Venn configuration.\n\nCombinatorics structures counting via addition/multiplication rules, circular arrangements (n − 1)!, derangements (items in wrong envelopes), and stars-and-bars distributions, while Data Interpretation extracts percentage shares, CAGR growth, and multi-axis chart ratios rapidly without losing sight of changing chart totals.',
          keyTakeaways: [
            'Conditional contrapositive equivalence: "If P then Q" (P → Q) is logically identical ONLY to "If NOT Q then NOT P" (¬Q → ¬P), NEVER to the converse (Q → P)!',
            'Number of ways to distribute n identical objects into r distinct bins: C(n + r − 1, r − 1) (with empty bins allowed) or C(n − 1, r − 1) (if every bin gets ≥ 1).',
            'In circular arrangements, distinct seatings around a table equal (n − 1)!; free-hanging bead necklaces that flip over halve this to (n − 1)!/2.',
          ],
          commonPitfalls: [
            'Assuming "Some A are B" forbids "All A are B" in formal syllogisms—in Venn logic, "Some" means "at least one" and stays compatible with full inclusion!',
            'Reading pie/bar charts without verifying whether total base counts differ across compared years!',
          ],
          weightage: 'High',
          checklist: [
            {
              id: 'chk-ga-a1',
              label: 'Syllogisms, contrapositives, seating & family trees',
              explanation:
                'Translate syllogisms ("All A are B", "No A is B", "Some A are B") into minimum-overlap and maximum-overlap Venn drawings; a conclusion follows ONLY if it holds across EVERY valid diagram! Standardize family trees using vertical generations, +/− gender markers, and double lines for spouses.',
              formulaLatex: '(P \\to Q) \\equiv (\\neg Q \\to \\neg P) \\equiv (\\neg P \\lor Q)',
              examTip:
                'If two mutually exhaustive contradictory options ("Some A are C" and "No A is C") cover all cases where neither holds universally alone, select "Either I or II follows"!',
            },
            {
              id: 'chk-ga-a2',
              label: 'Permutations, combinations, stars-and-bars & probability',
              explanation:
                'P(n, r) = n!/(n−r)! orders distinct selections; C(n, r) = n!/[r!(n−r)!] counts unordered subsets. Derangement count D_n = n![1 − 1/1! + 1/2! − … + (−1)ⁿ/n!] (e.g., D₃ = 2, D₄ = 9) counts zero fixed points. Use complement rule 1 − P(none) for "at least one" questions.',
              formulaLatex: 'D_n \\approx \\left[\\frac{n!}{e}\\right], \\quad P(\\ge 1) = 1 - P(0)',
              examTip:
                'Keep identical items straight: arranging MISSISSIPPI divides 11! by (4!·4!·2!), and gap method spaces non-adjacent items cleanly!',
            },
            {
              id: 'chk-ga-a3',
              label: 'Data Interpretation (tables, stacked bars, pie & radar charts)',
              explanation:
                'DI questions test rapid approximate fraction/ratio comparison rather than brute-force long division. Convert common fractions (1/7 ≈ 14.28%, 1/8 = 12.5%, 1/9 ≈ 11.1%, 1/11 ≈ 9.09%, 1/12 ≈ 8.33%) mentally and check whether pie/bar totals vary year over year.',
              formulaLatex: '\\%\\text{Growth} = \\frac{\\text{Final} - \\text{Initial}}{\\text{Initial}} \\times 100\\%, \\quad 360^\\circ = 100\\% \\text{ pie}',
              examTip:
                'In pie charts, 1% of total pie equals exact central angle 3.6°, and 10% equals 36°.',
            },
          ],
          resources: [
            { id: 'res-ga-a1', title: 'Analytical & DI Workbook.pdf', kind: 'pdf', ref: 'PDF Library · GA-03', pages: '14 pages' },
          ],
        },
      ],
    },
    {
      id: 'ch-ga-spatial',
      subjectId: 'sub-ga',
      title: 'Spatial Aptitude',
      order: 4,
      topics: [
        {
          id: 'top-ga-spatial',
          subjectId: 'sub-ga',
          chapterId: 'ch-ga-spatial',
          title: '2D/3D Transformations, Paper Folding, Cube Nets & Cross-Sections',
          keyFormulaLatex: '\\text{Unfold crease } x=a: \\; (x,y) \\mapsto (2a - x,\\; y)',
          keyFormulaCaption: 'Mirror reflection invariant when unfolding creased punched paper',
          summary:
            '2D/3D translation, scaling, mirroring & rotation, mirror/water images, punched paper folding symmetries, unfolded cube/polyhedra nets, block counting & planar cross-sections.',
          theoryOverview:
            'Spatial Aptitude evaluates visual-geometric reasoning across 2D and 3D transformations—an increasingly reliable 2-mark component of modern GATE papers. Rigid 2D/3D rotations preserve handedness (clockwise ordering of vertices/faces) and distances, whereas mirror reflections invert orientation chirality.\n\nPaper-folding and cutting problems work backward cleanly step-by-step across each crease axis as an exact mirror symmetry line. Cube/die nets identify opposite faces immediately without physical folding, while 3D isometric projections and planar slicing problems recover hidden block counts and exact 2D intersection polygons.',
          keyTakeaways: [
            'In any valid cube net, opposite faces are separated by exactly one square in a straight strip of 3 (or at a 2×1 knight-move L-step) and can NEVER share an edge in any 3D view!',
            'Pure 2D/3D rotation preserves face chirality (clockwise triple of faces (Top → Front → Right) stays clockwise), whereas mirror images flip chirality!',
            'If a square sheet is folded N times symmetrically in halves before punching 1 interior hole away from edges, unfolding yields up to 2^N symmetric holes.',
          ],
          commonPitfalls: [
            'Forgetting to rotate asymmetrically patterned directional symbols (arrows, L-shapes, letters) when mentally folding flaps onto vertical/side cube faces!',
            'Assuming a slanted planar slice through a solid cube can only make triangles or rectangles—tilted cuts through 5 or 6 faces produce PENTAGONS and regular HEXAGONS!',
          ],
          weightage: 'Core',
          checklist: [
            {
              id: 'chk-ga-sp1',
              label: 'Mirror images, water images & 2D/3D rigid rotations',
              explanation:
                'Vertical mirror reflection swaps Left ↔ Right while preserving Top/Bottom; water reflection (horizontal axis) swaps Top ↔ Bottom while preserving Left/Right. For asymmetrical 2D figures rotated in-plane, track one distinct reference pointer tip and check the clockwise angle to a secondary feature.',
              formulaLatex: 'R_\\theta\\begin{pmatrix}x\\\\y\\end{pmatrix} = \\begin{pmatrix}x\\cos\\theta - y\\sin\\theta\\\\ x\\sin\\theta + y\\cos\\theta\\end{pmatrix}',
              examTip:
                'Two successive reflections across perpendicular axes equal a 180° in-plane rotation (same chirality)!',
            },
            {
              id: 'chk-ga-sp2',
              label: 'Paper folding & hole punching reverse symmetry',
              explanation:
                'Trace folds in forward order (1 → 2 → 3) only to mark the final folded polygon boundary, then unfold strictly in REVERSE order (3 → 2 → 1), reflecting all existing cuts/holes across the active crease line at each step. Cuts intersecting a folded edge merge into double-wide symmetrical cutouts rather than separate holes.',
              examTip:
                'Focus on the quadrant/triangle containing the original punch first: the unfolded answer MUST match that corner exact hole-for-hole before checking mirrors!',
            },
            {
              id: 'chk-ga-sp3',
              label: '3D unfolded cube/polyhedra nets, block stacks & cross-sections',
              explanation:
                'Eliminate impossible folded cube options immediately by checking opposite pairs: two opposite faces can never appear together in any 3-face isometric corner view. Next check shared-edge alignment by rotating faces 90° around shared edges until they meet. For painted N×N×N cubes cut into unit cubes: 3-face painted = 8 corners; 2-face = 12(N−2); 1-face = 6(N−2)²; 0-face = (N−2)³.',
              formulaLatex: '\\text{Corners}(3\\text{-side})=8,\\; \\text{Edges}(2)=12(N-2),\\; \\text{Faces}(1)=6(N-2)^2,\\; \\text{Inner}(0)=(N-2)^3',
              examTip:
                'Note that a plane intersecting k faces of a convex 3D polyhedron produces a k-sided polygon cross-section!',
            },
          ],
          resources: [
            { id: 'res-ga-sp1', title: 'Spatial Reasoning & 3D Nets.pdf', kind: 'pdf', ref: 'PDF Library · GA-04', pages: '13 pages' },
          ],
        },
      ],
    },
  ],
};
