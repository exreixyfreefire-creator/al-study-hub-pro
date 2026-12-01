import type { SubjectId } from './types';

export interface SyllabusUnit {
  id: string;
  subject: SubjectId;
  unitNumber: string;
  titleEn: string;
  titleSi: string;
}

export interface FormulaEntry {
  id: string;
  subject: SubjectId;
  category: string;
  title: string;
  formula: string;
  notesSi: string;
  notesEn: string;
}

export const SL_AL_SYLLABUS: SyllabusUnit[] = [
  // Combined Mathematics
  { id: 'cm-1', subject: 'maths', unitNumber: 'Pure 01', titleEn: 'Real Numbers, Quadratics & Polynomials', titleSi: 'තාත්වික සංඛ්‍යා, වර්ගජ ශ්‍රිත හා බහුපද' },
  { id: 'cm-2', subject: 'maths', unitNumber: 'Pure 02', titleEn: 'Trigonometry & Inverse Trig Functions', titleSi: 'ත්‍රිකෝණමිතිය හා ප්‍රතිලෝම ත්‍රිකෝණමිතික ශ්‍රිත' },
  { id: 'cm-3', subject: 'maths', unitNumber: 'Pure 03', titleEn: 'Limits, Differentiation & Curve Sketching', titleSi: 'සීමා, අවකලනය හා වක්‍ර ඇඳීම' },
  { id: 'cm-4', subject: 'maths', unitNumber: 'Pure 04', titleEn: 'Integration & Area/Volume Applications', titleSi: 'අනුකලනය හා යෙදීම්' },
  { id: 'cm-5', subject: 'maths', unitNumber: 'Pure 05', titleEn: 'Straight Line, Circle & Coordinate Geometry', titleSi: 'සරල රේඛාව, වෘත්තය හා ඛණ්ඩාංක ජ්‍යාමිතිය' },
  { id: 'cm-6', subject: 'maths', unitNumber: 'Pure 06', titleEn: 'Complex Numbers, Permutations & Series', titleSi: 'සංකීර්ණ සංඛ්‍යා, සංකරණ, සංයෝජන හා ශ්‍රේණි' },
  { id: 'cm-7', subject: 'maths', unitNumber: 'Applied 01', titleEn: 'Vectors, Kinematics & Relative Velocity', titleSi: 'දෛශික, චලිත සමීකරණ හා සාපේක්ෂ ප්‍රවේගය' },
  { id: 'cm-8', subject: 'maths', unitNumber: 'Applied 02', titleEn: 'Newton’s Laws, Work, Energy & Impulse', titleSi: 'නිව්ටන් නියම, කාර්යය, ශක්තිය හා ආවේගය' },
  { id: 'cm-9', subject: 'maths', unitNumber: 'Applied 03', titleEn: 'Statics, Equilibrium, Friction & Centre of Mass', titleSi: 'ස්ථිතිකය, සමතුලිතතාව, ඝර්ෂණය හා ස්කන්ධ කේන්ද්‍රය' },
  { id: 'cm-10', subject: 'maths', unitNumber: 'Applied 04', titleEn: 'Simple Harmonic Motion, Probability & Statistics', titleSi: 'සරල අනුවර්තී චලිතය, සම්භාවිතාව හා සංඛ්‍යානය' },

  // Biology
  { id: 'bio-1', subject: 'bio', unitNumber: 'Unit 01', titleEn: 'Introduction to Biology', titleSi: 'ජීව විද්‍යාව හැඳින්වීම' },
  { id: 'bio-2', subject: 'bio', unitNumber: 'Unit 02', titleEn: 'Chemical & Cellular Basis of Life', titleSi: 'ජීවයේ රසායනික හා සෛලීය පදනම' },
  { id: 'bio-3', subject: 'bio', unitNumber: 'Unit 03', titleEn: 'Evolution & Diversity of Organisms', titleSi: 'පරිණාමය හා ජීවීන්ගේ විවිධත්වය' },
  { id: 'bio-4', subject: 'bio', unitNumber: 'Unit 04', titleEn: 'Plant Form and Function', titleSi: 'ශාක ආකාරය හා ක්‍රියාකාරිත්වය' },
  { id: 'bio-5', subject: 'bio', unitNumber: 'Unit 05', titleEn: 'Animal Form and Function (Human Physiology)', titleSi: 'සත්ත්ව ආකාරය හා ක්‍රියාකාරිත්වය' },
  { id: 'bio-6', subject: 'bio', unitNumber: 'Unit 06', titleEn: 'Genetics & Mendelian Inheritance', titleSi: 'ප්‍රවේණිය' },
  { id: 'bio-7', subject: 'bio', unitNumber: 'Unit 07', titleEn: 'Molecular Biology & Recombinant DNA', titleSi: 'අණුක ජීව විද්‍යාව හා ප්‍රතිසංයෝජිත DNA' },
  { id: 'bio-8', subject: 'bio', unitNumber: 'Unit 08', titleEn: 'Environmental Biology', titleSi: 'පාරිසරික ජීව විද්‍යාව' },
  { id: 'bio-9', subject: 'bio', unitNumber: 'Unit 09', titleEn: 'Microbiology', titleSi: 'ක්ෂුද්‍ර ජීව විද්‍යාව' },
  { id: 'bio-10', subject: 'bio', unitNumber: 'Unit 10', titleEn: 'Applied Biology', titleSi: 'ව්‍යවහාරික ජීව විද්‍යාව' },

  // Physics
  { id: 'phy-1', subject: 'physics', unitNumber: 'Unit 01', titleEn: 'Measurement & Dimensions', titleSi: 'මිනුම හා මාන' },
  { id: 'phy-2', subject: 'physics', unitNumber: 'Unit 02', titleEn: 'Mechanics & Rotational Motion', titleSi: 'යාන්ත්‍ර විද්‍යාව' },
  { id: 'phy-3', subject: 'physics', unitNumber: 'Unit 03', titleEn: 'Oscillations & Waves', titleSi: 'දෝලන හා තරංග' },
  { id: 'phy-4', subject: 'physics', unitNumber: 'Unit 04', titleEn: 'Thermal Physics', titleSi: 'තාප භෞතිකය' },
  { id: 'phy-5', subject: 'physics', unitNumber: 'Unit 05', titleEn: 'Gravitational, Electric & Magnetic Fields', titleSi: 'ගුරුත්වාකර්ෂණ, විද්‍යුත් හා චුම්බක ක්ෂේත්‍ර' },
  { id: 'phy-6', subject: 'physics', unitNumber: 'Unit 06', titleEn: 'Current Electricity & Electronics', titleSi: 'ධාරා විද්‍යුතය හා ඉලෙක්ට්‍රොනික විද්‍යාව' },
  { id: 'phy-7', subject: 'physics', unitNumber: 'Unit 07', titleEn: 'Matter & Radiation', titleSi: 'පදාර්ථය හා විකිරණය' },

  // Chemistry
  { id: 'che-1', subject: 'chemistry', unitNumber: 'Unit 01-03', titleEn: 'Atomic Structure, Bonding & Calculations', titleSi: 'පරමාණුක ව්‍යුහය, රසායනික බන්ධන හා ගණනය කිරීම්' },
  { id: 'che-2', subject: 'chemistry', unitNumber: 'Unit 04-05', titleEn: 'Gaseous State & Energetics', titleSi: 'වායු අවස්ථාව හා රසායනික ශක්ති විද්‍යාව' },
  { id: 'che-3', subject: 'chemistry', unitNumber: 'Unit 06', titleEn: 's, p, d Block Inorganic Chemistry', titleSi: 's, p, d ගොනු අකාබනික රසායනය' },
  { id: 'che-4', subject: 'chemistry', unitNumber: 'Unit 07-10', titleEn: 'Organic Chemistry & Conversions', titleSi: 'කාබනික රසායනය හා පරිවර්තන' },
  { id: 'che-5', subject: 'chemistry', unitNumber: 'Unit 11-13', titleEn: 'Kinetics, Equilibrium & Electrochemistry', titleSi: 'රසායනික චාලකය, සමතුලිතතාව හා විද්‍යුත් රසායනය' },
  { id: 'che-6', subject: 'chemistry', unitNumber: 'Unit 14', titleEn: 'Industrial & Environmental Chemistry', titleSi: 'කර්මාන්ත හා පාරිසරික රසායනය' },
];

/**
 * Comprehensive Sri Lankan G.C.E. A/L Equations, Biology Pathways & Complete Trigonometry Vault
 */
export const SL_AL_FORMULA_VAULT: FormulaEntry[] = [
  // TRIGONOMETRY (Complete Sri Lankan A/L Combined Maths Vault)
  {
    id: 'trig-1',
    subject: 'maths',
    category: 'Trigonometry (ත්‍රිකෝණමිතිය)',
    title: 'Pythagorean & Reciprocal Identities',
    formula: 'sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ',
    notesSi: 'සෑම θ ∈ ℝ සඳහාම වලංගු මූලික ත්‍රිකෝණමිතික සර්වසාම්‍යයන්.',
    notesEn: 'Fundamental trigonometric identities used in algebraic simplification & integration.',
  },
  {
    id: 'trig-2',
    subject: 'maths',
    category: 'Trigonometry (ත්‍රිකෝණමිතිය)',
    title: 'Compound Angle Formulas (සංයුක්ත කෝණ)',
    formula: 'sin(A ± B) = sinA cosB ± cosA sinB  |  cos(A ± B) = cosA cosB ∓ sinA sinB  |  tan(A ± B) = (tanA ± tanB)/(1 ∓ tanA tanB)',
    notesSi: 'සංයුක්ත කෝණ ප්‍රසාරණය — Pure Maths Paper I හා II අනිවාර්ය සමීකරණ.',
    notesEn: 'Core compound angle expansions essential for proofs and exact values.',
  },
  {
    id: 'trig-3',
    subject: 'maths',
    category: 'Trigonometry (ත්‍රිකෝණමිතිය)',
    title: 'Double & Half-Angle Formulas (ද්විත්ව හා අර්ධ කෝණ)',
    formula: 'sin2A = 2sinA cosA = 2t/(1+t²)  |  cos2A = cos²A - sin²A = 2cos²A - 1 = 1 - 2sin²A = (1-t²)/(1+t²)  |  tan2A = 2t/(1-t²), where t = tanA',
    notesSi: 't = tan(A/2) ආදේශය අනුකලනය සහ ත්‍රිකෝණමිතික සමීකරණ විසඳීමට ඉතා වැදගත් වේ.',
    notesEn: 't-substitution formulas critical for rational trig integrals and equation solving.',
  },
  {
    id: 'trig-4',
    subject: 'maths',
    category: 'Trigonometry (ත්‍රිකෝණමිතිය)',
    title: 'Factor Formulas (Sum ↔ Product / ඓක්‍යය ↔ ගුණිතය)',
    formula: 'sinC + sinD = 2sin((C+D)/2)cos((C-D)/2)  |  sinC - sinD = 2cos((C+D)/2)sin((C-D)/2)  |  cosC + cosD = 2cos((C+D)/2)cos((C-D)/2)  |  cosC - cosD = -2sin((C+D)/2)sin((C-D)/2)',
    notesSi: 'ත්‍රිකෝණමිතික සමීකරණ සාධක කිරීමට හා ත්‍රිකෝණ සර්වසාම්‍ය ඔප්පු කිරීමට භාවිතා වේ.',
    notesEn: 'Sum-to-product identities for solving trig equations and triangle proofs (A+B+C=π).',
  },
  {
    id: 'trig-5',
    subject: 'maths',
    category: 'Trigonometry (ත්‍රිකෝණමිතිය)',
    title: 'General Solutions (සාධාරණ විසඳුම්)',
    formula: 'sinθ = sinα ⇒ θ = nπ + (-1)ⁿα  |  cosθ = cosα ⇒ θ = 2nπ ± α  |  tanθ = tanα ⇒ θ = nπ + α   (n ∈ ℤ)',
    notesSi: 'සාධාරණ විසඳුම් ලියන විට n ∈ ℤ බව අනිවාර්යයෙන්ම සඳහන් කරන්න.',
    notesEn: 'Always state n ∈ ℤ (integer) when writing general solutions in A/L marking schemes.',
  },
  {
    id: 'trig-6',
    subject: 'maths',
    category: 'Trigonometry (ත්‍රිකෝණමිතිය)',
    title: 'R-Formula & Sine/Cosine Rules (R-ආකාරය හා ත්‍රිකෝණ නියම)',
    formula: 'a cosθ + b sinθ = R cos(θ - α), R = √(a²+b²), tanα = b/a  |  a/sinA = b/sinB = c/sinC = 2R  |  a² = b² + c² - 2bc cosA',
    notesSi: 'උපරිම/අවම අගයන් සෙවීමට (±R) සහ ත්‍රිකෝණ විසඳීමට යොදාගනී.',
    notesEn: 'Max/Min value is ±√(a²+b²); Sine & Cosine rules apply to any triangle ABC.',
  },
  {
    id: 'calc-1',
    subject: 'maths',
    category: 'Calculus & Series (කලනය)',
    title: 'Standard Derivatives & Integrals',
    formula: 'd/dx(sin⁻¹x) = 1/√(1-x²)  |  d/dx(tan⁻¹x) = 1/(1+x²)  |  ∫ u dv = uv - ∫ v du  |  lim(x→0) (sinx / x) = 1',
    notesSi: 'කොටස් වශයෙන් අනුකලනය (LIATE නියමය) සහ ප්‍රතිලෝම ත්‍රිකෝණමිතික අවකලනය.',
    notesEn: 'Integration by parts (LIATE order) and standard inverse trig derivatives.',
  },
  {
    id: 'mech-1',
    subject: 'maths',
    category: 'Applied Maths (ව්‍යවහාරික ගණිතය)',
    title: 'Projectile, SHM & Circular Motion',
    formula: 'R = (u²sin2α)/g  |  a = -ω²x, v² = ω²(a² - x²), T = 2π/ω  |  F_c = mv²/r = mrω²',
    notesSi: 'ප්‍රක්ෂිප්ත පරාසය, සරල අනුවර්තී චලිතය සහ වෘත්තාකාර චලිත සමීකරණ.',
    notesEn: 'Core Applied Maths equations for Projectiles, SHM, and Circular Motion.',
  },

  // BIOLOGY (Sri Lankan A/L Syllabus Equations, Biochemical Formulas & Key Notes)
  {
    id: 'bio-f1',
    subject: 'bio',
    category: 'Photosynthesis & Respiration (ප්‍රභාසංශ්ලේෂණය හා ශ්වසනය)',
    title: 'Overall Photosynthesis & Aerobic Respiration Equations',
    formula: '6CO₂ + 12H₂O —(Light/Chlorophyll)→ C₆H₁₂O₆ + 6O₂ + 6H₂O  |  C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 32 ATP',
    notesSi: 'C3 ශාකවල RuBisCO එන්සයිමයද, C4 ශාකවල PEP carboxylase (මධ්‍යපර්ණ සෛල) ප්‍රාථමික CO₂ ප්‍රතිග්‍රාහකය වේ.',
    notesEn: 'Remember C3 (RuBisCO, 3-PGA) vs C4 (PEP carboxylase, Oxaloacetate in mesophyll, Calvin cycle in bundle sheath).',
  },
  {
    id: 'bio-f2',
    subject: 'bio',
    category: 'Plant Water Relations (ශාක ජල සම්බන්ධතා)',
    title: 'Water Potential Equation (ජල විභව සමීකරණය)',
    formula: 'Ψw = Ψs + Ψp   (Pure water Ψw = 0 MPa; Ψs ≤ 0; Turgid cell Ψp > 0; Incipient plasmolysis Ψp = 0 ⇒ Ψw = Ψs)',
    notesSi: 'ජලය සැමවිටම ඉහළ ජල විභවයක සිට පහළ ජල විභවයක් වෙත ගමන් කරයි.',
    notesEn: 'Water moves passively from higher (less negative) Ψw to lower (more negative) Ψw.',
  },
  {
    id: 'bio-f3',
    subject: 'bio',
    category: 'Genetics & Population (ප්‍රවේණිය)',
    title: 'Hardy-Weinberg Equilibrium & Genetic Ratios',
    formula: 'p + q = 1  |  p² + 2pq + q² = 1  |  Dihybrid F₂ = 9:3:3:1  |  Test Cross = 1:1:1:1',
    notesSi: 'p = ප්‍රමුඛ ඇලීල සංඛ්‍යාතය, q = නිලීන ඇලීල සංඛ්‍යාතය, 2pq = විෂමයුග්මක සංඛ්‍යාතය.',
    notesEn: 'Applies only to large populations with random mating and no mutation, migration, or natural selection.',
  },
  {
    id: 'bio-f4',
    subject: 'bio',
    category: 'Human Physiology (මානව කායික විද්‍යාව)',
    title: 'Cardiac Output, Pulmonary Ventilation & GFR',
    formula: 'CO = HR × SV (≈ 72 × 70 mL ≈ 5 L/min)  |  VC = TV + IRV + ERV  |  GFR ≈ 125 mL/min (180 L/day)',
    notesSi: 'හෘද ප්‍රතිදානය (CO), ජීව ධාරිතාව (VC) සහ ගුච්ඡිකා පෙරීම් සීඝ්‍රතාව (GFR) MCQ සඳහා අතිශය වැදගත්ය.',
    notesEn: 'High-yield Sri Lankan A/L Biology Paper I quantitative physiology benchmarks.',
  },

  // PHYSICS
  {
    id: 'phy-f1',
    subject: 'physics',
    category: 'Waves & Optics (තරංග හා ප්‍රකාශ විද්‍යාව)',
    title: 'Doppler Effect, Lens & Diffraction Grating',
    formula: "f' = f (v ± v_o)/(v ∓ v_s)  |  1/v - 1/u = 1/f  |  d sinθ = nλ  |  v = √(T/μ)",
    notesSi: 'නව කාටීසීය ලකුණු සම්මුතිය (New Cartesian Sign Convention) නිවැරදිව භාවිතා කරන්න.',
    notesEn: 'Apply New Cartesian Sign Convention consistently for mirrors and thin lenses.',
  },
  {
    id: 'phy-f2',
    subject: 'physics',
    category: 'Electricity & Fields (විද්‍යුතය හා ක්ෂේත්‍ර)',
    title: 'Coulomb, Gauss, Capacitors & Kirchoff',
    formula: 'F = (1/4πε₀)(q₁q₂/r²)  |  C = Q/V = ε₀A/d  |  E = ½CV²  |  V = E - Ir  |  F = BIL sinθ',
    notesSi: 'ධාරිත්‍රකයක ගබඩා වන ශක්තිය E = ½QV = ½CV² = Q²/2C.',
    notesEn: 'Key formulas for Electrostatics, Current Electricity, and Electromagnetism.',
  },

  // CHEMISTRY
  {
    id: 'che-f1',
    subject: 'chemistry',
    category: 'Physical Chemistry (භෞතික රසායනය)',
    title: 'Ideal Gas, Thermodynamics & Equilibrium',
    formula: 'PV = nRT  |  ΔG° = ΔH° - TΔS° = -RT lnK  |  Kp = Kc(RT)^Δn  |  pH = pKa + log([A⁻]/[HA])',
    notesSi: 'ස්වයංසිද්ධ ප්‍රතික්‍රියාවක් සඳහා ΔG < 0 විය යුතුය. Henderson-Hasselbalch සමීකරණය ස්වාරක්ෂක ද්‍රාවණ සඳහාය.',
    notesEn: 'Spontaneous when ΔG < 0; Henderson-Hasselbalch governs buffer pH calculations.',
  },
  {
    id: 'che-f2',
    subject: 'chemistry',
    category: 'Organic Conversions (කාබනික පරිවර්තන)',
    title: 'Key A/L Organic Pathways',
    formula: 'R-CH₂OH —(PCC)→ R-CHO —(KMnO₄/H⁺)→ R-COOH  |  R-X —(KCN/EtOH)→ R-CN —(H₃O⁺/Δ)→ R-COOH  |  Ar-NH₂ —(NaNO₂/HCl, 0-5°C)→ Ar-N₂⁺Cl⁻',
    notesSi: 'කාබන් දාමය දිගු කිරීමට KCN හෝ Grignard ප්‍රතිකාරකය (RMgX) භාවිතා කරන්න.',
    notesEn: 'Use KCN or Grignard reagents to extend carbon chains; diazonium salts unlock aromatic substitutions.',
  },
];
