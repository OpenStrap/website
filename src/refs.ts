/*
 * Papers cited in OpenStrap/analytics (code comments, checked Nov 2026). Used by /science and
 * the citation strip on the home page. DOIs checked against Crossref, Nelson 1979 against PubMed.
 * Add a paper here only once it is cited in code.
 */
export type Ref = { id: string; short: string; authors: string; title: string; source: string; href?: string }

const doi = (d: string) => `https://doi.org/${d}`

export const REFS: Ref[] = [
  { id: 'banister1991', short: 'Banister 1991', authors: 'Banister EW', title: 'Modeling elite athletic performance.', source: 'In: MacDougall JD, Wenger HA, Green HJ, eds. Physiological Testing of the High-Performance Athlete. 2nd ed. Human Kinetics; 1991:403–424.' },
  { id: 'morton1990', short: 'Morton 1990', authors: 'Morton RH, Fitz-Clarke JR, Banister EW', title: 'Modeling human performance in running.', source: 'J Appl Physiol. 1990;69(3):1171–1177.', href: doi('10.1152/jappl.1990.69.3.1171') },
  { id: 'banister1975', short: 'Banister 1975', authors: 'Banister EW, Calvert TW, Savage MV, Bach T', title: 'A systems model of training for athletic performance.', source: 'Aust J Sports Med. 1975;7(3):57–61.' },
  { id: 'tanaka2001', short: 'Tanaka 2001', authors: 'Tanaka H, Monahan KD, Seals DR', title: 'Age-predicted maximal heart rate revisited.', source: 'J Am Coll Cardiol. 2001;37(1):153–156.', href: doi('10.1016/S0735-1097(00)01054-8') },
  { id: 'taskforce1996', short: 'Task Force 1996', authors: 'Task Force of the European Society of Cardiology and the North American Society of Pacing and Electrophysiology', title: 'Heart rate variability: standards of measurement, physiological interpretation and clinical use.', source: 'Circulation. 1996;93(5):1043–1065.', href: doi('10.1161/01.CIR.93.5.1043') },
  { id: 'lipponen2019', short: 'Lipponen and Tarvainen 2019', authors: 'Lipponen JA, Tarvainen MP', title: 'A robust algorithm for heart rate variability time series artefact correction using novel beat classification.', source: 'J Med Eng Technol. 2019;43(3):173–181.', href: doi('10.1080/03091902.2019.1640306') },
  { id: 'laguna1998', short: 'Laguna 1998', authors: 'Laguna P, Moody GB, Mark RG', title: 'Power spectral density of unevenly sampled data by least-square analysis: performance and application to heart rate signals.', source: 'IEEE Trans Biomed Eng. 1998;45(6):698–715.', href: doi('10.1109/10.678605') },
  { id: 'vanhees2013', short: 'van Hees 2013', authors: 'van Hees VT, Gorzelniak L, Dean León EC, et al.', title: 'Separating movement and gravity components in an acceleration signal and implications for the assessment of human daily physical activity.', source: 'PLoS One. 2013;8(4):e61691.', href: doi('10.1371/journal.pone.0061691') },
  { id: 'vanhees2015', short: 'van Hees 2015', authors: 'van Hees VT, Sabia S, Anderson KN, et al.', title: 'A novel, open access method to assess sleep duration using a wrist-worn accelerometer.', source: 'PLoS One. 2015;10(11):e0142533.', href: doi('10.1371/journal.pone.0142533') },
  { id: 'vanhees2018', short: 'van Hees 2018', authors: 'van Hees VT, Sabia S, Jones SE, et al.', title: 'Estimating sleep parameters using an accelerometer without sleep diary.', source: 'Sci Rep. 2018;8:12975.', href: doi('10.1038/s41598-018-31266-z') },
  { id: 'webster1982', short: 'Webster 1982', authors: 'Webster JB, Kripke DF, Messin S, et al.', title: 'An activity-based sleep monitor system for ambulatory use.', source: 'Sleep. 1982;5(4):389–399.', href: doi('10.1093/sleep/5.4.389') },
  { id: 'cole1992', short: 'Cole 1992', authors: 'Cole RJ, Kripke DF, Gruen W, et al.', title: 'Automatic sleep/wake identification from wrist activity.', source: 'Sleep. 1992;15(5):461–469.', href: doi('10.1093/sleep/15.5.461') },
  { id: 'rosenblum2024', short: 'Rosenblum 2024', authors: 'Rosenblum Y, Jafarzadeh Esfahani M, Adelhöfer N, et al.', title: 'Fractal cycles of sleep, a new aperiodic activity-based definition of sleep cycles.', source: 'eLife. 2024;13:RP96784.', href: doi('10.7554/eLife.96784') },
  { id: 'plews2013', short: 'Plews 2013', authors: 'Plews DJ, Laursen PB, Stanley J, et al.', title: 'Training adaptation and heart rate variability in elite endurance athletes: opening the door to effective monitoring.', source: 'Sports Med. 2013;43(9):773–781.', href: doi('10.1007/s40279-013-0071-8') },
  { id: 'kiviniemi2007', short: 'Kiviniemi 2007', authors: 'Kiviniemi AM, Hautala AJ, Kinnunen H, et al.', title: 'Endurance training guided individually by daily heart rate variability measurements.', source: 'Eur J Appl Physiol. 2007;101(6):743–751.', href: doi('10.1007/s00421-007-0552-2') },
  { id: 'pimentel2017', short: 'Pimentel 2017', authors: 'Pimentel MAF, Johnson AEW, Charlton PH, et al.', title: 'Toward a robust estimation of respiratory rate from pulse oximeters.', source: 'IEEE Trans Biomed Eng. 2017;64(8):1914–1923.', href: doi('10.1109/TBME.2016.2613124') },
  { id: 'karlen2013', short: 'Karlen 2013', authors: 'Karlen W, Raman S, Ansermino JM, et al.', title: 'Multiparameter respiratory rate estimation from the photoplethysmogram.', source: 'IEEE Trans Biomed Eng. 2013;60(7):1946–1953.', href: doi('10.1109/TBME.2013.2246160') },
  // ponytail: no DOI or index entry exists; page range differs between secondary sources, so it is left out.
  { id: 'baevsky2001', short: 'Baevsky 2001', authors: 'Baevsky RM, et al.', title: 'Analysis of heart rate variability using different electrocardiographic systems (methodical recommendations).', source: 'Vestnik Arrhythmologii. 2001;24. In Russian.' },
  { id: 'page1954', short: 'Page 1954', authors: 'Page ES', title: 'Continuous inspection schemes.', source: 'Biometrika. 1954;41(1–2):100–115.', href: doi('10.1093/biomet/41.1-2.100') },
  { id: 'nelson1979', short: 'Nelson 1979', authors: 'Nelson W, Tong YL, Lee JK, Halberg F', title: 'Methods for cosinor-rhythmometry.', source: 'Chronobiologia. 1979;6(4):305–323.', href: 'https://pubmed.ncbi.nlm.nih.gov/548245/' },
]

export const REF: Record<string, Ref> = Object.fromEntries(REFS.map((r) => [r.id, r]))

/** The paper itself when it has a DOI or index page, otherwise our own reference entry. */
export const refHref = (id: string) => REF[id].href ?? `/science#ref-${id}`
