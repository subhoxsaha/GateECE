export type FormattedSegment =
  | { type: 'text'; value: string }
  | { type: 'sub'; value: string }
  | { type: 'sup'; value: string }
  | { type: 'mathInline'; value: string }
  | { type: 'mathBlock'; value: string };

const IGNORED_LOWER_WORDS = new Set([
  'an',
  'as',
  'at',
  'by',
  'do',
  'go',
  'if',
  'in',
  'is',
  'it',
  'my',
  'no',
  'of',
  'on',
  'or',
  'so',
  'to',
  'up',
  'us',
  'we',
  'and',
  'the',
  'for',
  'not',
  'you',
  'are',
  'but',
  'can',
  'out',
  'use',
  'all',
  'any',
  'how',
  'its',
  'may',
  'new',
  'now',
  'old',
  'see',
  'two',
  'way',
  'who',
]);

export function normalizeMathSymbols(raw: string): string {
  return raw
    .replace(/\b([XH])\(jw(\/[^)]+)?\)/g, '$1(jω$2)')
    .replace(/\(([^()]*?)\+\s*jw\)/g, '($1+ jω)')
    .replace(/(\d)pi\b/g, '$1π')
    .replace(/\bpi\b/g, 'π')
    .replace(/\bsqrt\(/g, '√(')
    .replace(/\bpsi_s\b/g, 'ψ_s')
    .replace(/\bphi_F\b/g, 'φ_F')
    .replace(/\bgamma\s*\*/g, 'γ ·')
    .replace(/\b([NZVI])0\b/g, '$1_0')
    .replace(/ <= /g, ' ≤ ')
    .replace(/ >= /g, ' ≥ ')
    .replace(/ != /g, ' ≠ ')
    .replace(/ <-> /g, ' ↔ ')
    .replace(/ -> /g, ' → ');
}

function tokenizePlainSegment(input: string): FormattedSegment[] {
  const text = normalizeMathSymbols(input);
  const out: FormattedSegment[] = [];

  const tokenRegex =
    /(?<![A-Za-z_])([∑∫∏∮∯∬∭A-Za-zâêîôûÂÊÎÔÛΑ-Ωα-ωΓΔΘΛΞΠΣΦΨΩ][\u0300-\u036f]?[A-Za-zâêîôûÂÊÎÔÛΑ-Ωα-ωΓΔΘΛΞΠΣΦΨΩ]{0,4}[⁺⁻′*]?)_\{([^}]{1,20})\}|(?<![A-Za-z_])([∑∫∏∮∯∬∭A-Za-zâêîôûÂÊÎÔÛΑ-Ωα-ωΓΔΘΛΞΠΣΦΨΩ][\u0300-\u036f]?[A-Za-zâêîôûÂÊÎÔÛΑ-Ωα-ωΓΔΘΛΞΠΣΦΨΩ]{0,3}[⁺⁻′*]?)_([A-Za-zΑ-Ωα-ω0-9∞+\-−]+(?:,[A-Za-zΑ-Ωα-ω0-9∞+\-−]+)?)(?![A-Za-z0-9_])(?!(?:\.[A-Za-z]{2,4}\b))|(?<=[)|])_\{?([A-Za-zΑ-Ωα-ω0-9∞]{1,10})\}?|(?<=[A-Za-zΑ-Ωα-ωΓΔΘΛΞΠΣΦΨΩℝℕℤℚℂ0-9)\]\}])\^\{([^}]{1,28})\}|(?<=[A-Za-zΑ-Ωα-ωΓΔΘΛΞΠΣΦΨΩℝℕℤℚℂ0-9)\]\}])\^\(([^)]{1,18})\)|(?<=[A-Za-zΑ-Ωα-ωΓΔΘΛΞΠΣΦΨΩℝℕℤℚℂ0-9)\]\}])\^([A-Za-zΑ-Ωα-ω0-9∞+\-−]{1,4})/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    const start = match.index;
    const full = match[0];

    if (match[3] && match[4]) {
      const baseClean = match[3].replace(/[⁺⁻′*\u0300-\u036f]/g, '');
      if (
        IGNORED_LOWER_WORDS.has(baseClean) ||
        (baseClean.length === 4 && baseClean !== baseClean.toUpperCase())
      ) {
        continue;
      }
      if (match[4].length > 10) {
        continue;
      }
    }

    if (start > lastIndex) {
      out.push({ type: 'text', value: text.slice(lastIndex, start) });
    }

    if (match[1] && match[2]) {
      out.push({ type: 'text', value: match[1] });
      out.push({ type: 'sub', value: match[2] });
    } else if (match[3] && match[4]) {
      out.push({ type: 'text', value: match[3] });
      out.push({ type: 'sub', value: match[4] });
    } else if (match[5]) {
      out.push({ type: 'sub', value: match[5] });
    } else if (match[6]) {
      out.push({ type: 'sup', value: match[6] });
    } else if (match[7]) {
      out.push({ type: 'sup', value: match[7] });
    } else if (match[8]) {
      out.push({ type: 'sup', value: match[8] });
    } else {
      out.push({ type: 'text', value: full });
    }

    lastIndex = start + full.length;
  }

  if (lastIndex < text.length) {
    out.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return out;
}

export function tokenizeEngineeringProse(input: string): FormattedSegment[] {
  if (!input) return [];

  const segments: FormattedSegment[] = [];
  const mathRegex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = mathRegex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push(...tokenizePlainSegment(input.slice(lastIndex, match.index)));
    }
    if (match[1] !== undefined) {
      segments.push({ type: 'mathBlock', value: match[1].trim() });
    } else if (match[2] !== undefined) {
      segments.push({ type: 'mathInline', value: match[2].trim() });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    segments.push(...tokenizePlainSegment(input.slice(lastIndex)));
  }

  return segments;
}
