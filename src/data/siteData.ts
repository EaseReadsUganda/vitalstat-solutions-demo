export interface ServiceItem {
  id: string;
  title: string;
  category: 'Biostatistics' | 'Monitoring & Evaluation' | 'Public Health Data Analytics';
  description: string;
  iconKey: 'biostat' | 'me' | 'publichealth' | 'surveys' | 'modeling' | 'reporting';
  scopePoints: string[];
  outputs: string[];
  audienceNote: string;
}

export interface FocusAreaNavItem {
  id: string;
  name: string;
  summary: string;
  dashboardTab: DashboardTabKey;
}

export type DashboardTabKey = 'biostatistics' | 'monitoring' | 'publicHealth' | 'reporting';

export interface DashboardViewData {
  key: DashboardTabKey;
  label: string;
  kpis: {
    label: string;
    value: string;
    tag: string;
    accent: string;
  }[];
  performance: {
    period: string;
    seriesA: number;
    seriesB: number;
  }[];
  seriesALabel: string;
  seriesBLabel: string;
  details: {
    label: string;
    value: string;
  }[];
  trendBadge: string;
  trendPrimary: number[];
  trendSecondary: number[];
  summaryCenter: string;
  summaryLabel: string;
  segments: { label: string; pct: number; color: string }[];
}

export interface WorkAreaTile {
  id: 'study' | 'me_framework' | 'surveys' | 'indicators' | 'modeling' | 'briefs';
  name: string;
  shortLabel: string;
  servicePillar: 'Biostatistics' | 'Monitoring & Evaluation' | 'Public Health Data Analytics';
  description: string;
  focusTag: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
}

export const CORE_SERVICE_NAMES = [
  'Biostatistics',
  'Monitoring & Evaluation',
  'Public Health Data Analytics',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'biostatistics',
    title: 'Biostatistics',
    category: 'Biostatistics',
    description:
      'Rigorous statistical design, sample size estimation, and inferential modeling for clinical, community, and public health datasets.',
    iconKey: 'biostat',
    scopePoints: [
      'Study design support, sampling frames, and power or sample size estimation',
      'Descriptive, bivariate, and multivariable statistical analysis for health research',
      'Clear statistical interpretation aligned with scientific and program standards',
    ],
    outputs: ['Statistical analysis plans', 'Cleaned analysis scripts', 'Technical results tables'],
    audienceNote: 'Designed for health programs, academic collaborations, and NGO research teams.',
  },
  {
    id: 'monitoring-evaluation',
    title: 'Monitoring & Evaluation',
    category: 'Monitoring & Evaluation',
    description:
      'Structured M&E frameworks, indicator definitions, and routine performance tracking tailored to NGO and health program goals.',
    iconKey: 'me',
    scopePoints: [
      'Logical frameworks, theories of change, and clear indicator reference sheets',
      'Routine data collection templates, quality assurance checks, and tracking tools',
      'Midterm and endline program evaluation design and comparative outcome analysis',
    ],
    outputs: ['M&E plans & logframes', 'Indicator tracking sheets', 'Evaluation reports'],
    audienceNote: 'Built to help NGOs track program progress clearly from baseline to closeout.',
  },
  {
    id: 'public-health-analytics',
    title: 'Public Health Data Analytics',
    category: 'Public Health Data Analytics',
    description:
      'Turning routine health facility, community, and survey datasets into structured insights for evidence-informed health decisions.',
    iconKey: 'publichealth',
    scopePoints: [
      'Data cleaning, harmonization, and validation across multi-site health datasets',
      'Trend analysis across geographic areas, cohorts, and health service indicators',
      'Structured visual summaries supporting program coordination and health planning',
    ],
    outputs: ['Harmonized datasets', 'Public health indicator briefs', 'Visual summary tables'],
    audienceNote: 'Supports public health initiatives and implementing partners with usable evidence.',
  },
  {
    id: 'survey-assessment-design',
    title: 'Baseline & Endline Surveys',
    category: 'Monitoring & Evaluation',
    description:
      'End-to-end survey structuring, sampling methodology, and comparative indicator evaluation across program implementation phases.',
    iconKey: 'surveys',
    scopePoints: [
      'Sampling strategy aligned with program catchment areas and target populations',
      'Structured questionnaire review for measurable, analyzable indicator fields',
      'Baseline-to-endline comparisons documenting programmatic change transparently',
    ],
    outputs: ['Sampling protocols', 'Validated survey datasets', 'Comparative findings briefs'],
    audienceNote: 'Part of our Monitoring & Evaluation practice for NGO field assessments.',
  },
  {
    id: 'epidemiological-modeling',
    title: 'Health Outcomes Analysis',
    category: 'Biostatistics',
    description:
      'Methodical evaluation of risk factors, intervention outcomes, and longitudinal patterns in public health and community studies.',
    iconKey: 'modeling',
    scopePoints: [
      'Association and regression modeling tailored to health outcome variables',
      'Subgroup and stratified analysis across demographic and programmatic cohorts',
      'Transparent reporting of confidence intervals, assumptions, and limitations',
    ],
    outputs: ['Model output summaries', 'Stratified outcome tables', 'Methodology notes'],
    audienceNote: 'Part of our Biostatistics service for evidence-based health programs.',
  },
  {
    id: 'program-data-reporting',
    title: 'Health Program Reporting',
    category: 'Public Health Data Analytics',
    description:
      'Clear analytical tables, reproducible charts, and narrative data summaries prepared for program teams and stakeholders.',
    iconKey: 'reporting',
    scopePoints: [
      'Standardized indicator summaries tailored to routine reporting calendars',
      'Clean, accessible charts highlighting key patterns without visual clutter',
      'Reproducible workflows that make periodic data updates straightforward',
    ],
    outputs: ['Routine indicator packs', 'Publication-ready charts', 'Executive data summaries'],
    audienceNote: 'Part of our Public Health Data Analytics practice for NGO reporting.',
  },
];

export const FOCUS_AREA_NAV: FocusAreaNavItem[] = [
  {
    id: 'biostat-focus',
    name: 'Biostatistics & Study Design',
    summary: 'Sampling design, statistical inference, and health outcome modeling.',
    dashboardTab: 'biostatistics',
  },
  {
    id: 'me-focus',
    name: 'NGO Monitoring & Evaluation',
    summary: 'Indicator frameworks, routine tracking, and baseline-endline evaluations.',
    dashboardTab: 'monitoring',
  },
  {
    id: 'ph-focus',
    name: 'Public Health Surveillance',
    summary: 'Multi-site dataset harmonization and population health trend summaries.',
    dashboardTab: 'publicHealth',
  },
  {
    id: 'report-focus',
    name: 'Program Reporting & Visuals',
    summary: 'Structured tables and clear visual briefs for health program teams.',
    dashboardTab: 'reporting',
  },
];

export const DASHBOARD_VIEWS: Record<DashboardTabKey, DashboardViewData> = {
  biostatistics: {
    key: 'biostatistics',
    label: 'Biostatistics',
    kpis: [
      { label: 'Study Arms', value: 'Group A/B', tag: 'Sample', accent: '#0A8585' },
      { label: 'Covariates', value: '12 Vars', tag: 'Model', accent: '#F5B73B' },
      { label: 'Strata', value: '4 Cohorts', tag: 'Design', accent: '#4C6EF5' },
      { label: 'Check Status', value: 'Validated', tag: 'QA', accent: '#F06449' },
    ],
    performance: [
      { period: 'S1', seriesA: 68, seriesB: 52 },
      { period: 'S2', seriesA: 58, seriesB: 64 },
      { period: 'S3', seriesA: 82, seriesB: 56 },
      { period: 'S4', seriesA: 64, seriesB: 76 },
      { period: 'S5', seriesA: 86, seriesB: 62 },
      { period: 'S6', seriesA: 74, seriesB: 80 },
      { period: 'S7', seriesA: 79, seriesB: 59 },
    ],
    seriesALabel: 'Cohort A (Sample)',
    seriesBLabel: 'Cohort B (Sample)',
    details: [
      { label: 'Design Type', value: 'Cross-Sectional' },
      { label: 'Sampling', value: 'Stratified' },
      { label: 'Missing Data', value: 'Audited' },
      { label: 'Model Family', value: 'Regression' },
      { label: 'Data Mode', value: 'Illustrative' },
    ],
    trendBadge: 'Illustrative',
    trendPrimary: [34, 46, 44, 62, 58, 72, 70, 82],
    trendSecondary: [26, 32, 39, 36, 48, 46, 55, 60],
    summaryCenter: 'Sample',
    summaryLabel: 'Strata Split',
    segments: [
      { label: 'Stratum 1', pct: 38, color: '#0A8585' },
      { label: 'Stratum 2', pct: 27, color: '#4C6EF5' },
      { label: 'Stratum 3', pct: 21, color: '#F5B73B' },
      { label: 'Stratum 4', pct: 14, color: '#F06449' },
    ],
  },
  monitoring: {
    key: 'monitoring',
    label: 'M&E Tracking',
    kpis: [
      { label: 'Phase', value: 'Baseline', tag: 'Stage 1', accent: '#0A8585' },
      { label: 'Indicators', value: 'Core Set', tag: 'Logframe', accent: '#F5B73B' },
      { label: 'Sites', value: 'Multi-Site', tag: 'Field', accent: '#4C6EF5' },
      { label: 'Review', value: 'Quarterly', tag: 'Cycle', accent: '#F06449' },
    ],
    performance: [
      { period: 'Q1', seriesA: 54, seriesB: 44 },
      { period: 'Q2', seriesA: 66, seriesB: 52 },
      { period: 'Q3', seriesA: 72, seriesB: 60 },
      { period: 'Q4', seriesA: 80, seriesB: 68 },
      { period: 'Q5', seriesA: 78, seriesB: 72 },
      { period: 'Q6', seriesA: 88, seriesB: 76 },
      { period: 'Q7', seriesA: 84, seriesB: 80 },
    ],
    seriesALabel: 'Observed (Sample)',
    seriesBLabel: 'Reference (Sample)',
    details: [
      { label: 'Framework', value: 'Logical Model' },
      { label: 'Collection', value: 'Routine Forms' },
      { label: 'Verification', value: 'DQA Checklist' },
      { label: 'Comparison', value: 'Pre / Post' },
      { label: 'Data Mode', value: 'Illustrative' },
    ],
    trendBadge: 'Sample Curve',
    trendPrimary: [28, 38, 48, 54, 65, 70, 79, 86],
    trendSecondary: [22, 28, 34, 40, 46, 52, 58, 64],
    summaryCenter: 'M&E',
    summaryLabel: 'Domains',
    segments: [
      { label: 'Inputs', pct: 30, color: '#0A8585' },
      { label: 'Outputs', pct: 28, color: '#4C6EF5' },
      { label: 'Outcomes', pct: 24, color: '#F5B73B' },
      { label: 'Quality', pct: 18, color: '#F06449' },
    ],
  },
  publicHealth: {
    key: 'publicHealth',
    label: 'Public Health',
    kpis: [
      { label: 'Scope', value: 'District', tag: 'Sample', accent: '#0A8585' },
      { label: 'Streams', value: 'Routine', tag: 'Health', accent: '#F5B73B' },
      { label: 'Cadence', value: 'Monthly', tag: 'Series', accent: '#4C6EF5' },
      { label: 'Format', value: 'Clean CSV', tag: 'Ready', accent: '#F06449' },
    ],
    performance: [
      { period: 'M1', seriesA: 62, seriesB: 50 },
      { period: 'M2', seriesA: 68, seriesB: 56 },
      { period: 'M3', seriesA: 74, seriesB: 60 },
      { period: 'M4', seriesA: 70, seriesB: 66 },
      { period: 'M5', seriesA: 84, seriesB: 70 },
      { period: 'M6', seriesA: 88, seriesB: 74 },
      { period: 'M7', seriesA: 82, seriesB: 78 },
    ],
    seriesALabel: 'Indicator X (Sample)',
    seriesBLabel: 'Indicator Y (Sample)',
    details: [
      { label: 'Source Type', value: 'Health Records' },
      { label: 'Disaggregation', value: 'Age & Site' },
      { label: 'Validation', value: 'Range Checks' },
      { label: 'Output', value: 'Trend Brief' },
      { label: 'Data Mode', value: 'Illustrative' },
    ],
    trendBadge: 'Mock Series',
    trendPrimary: [38, 44, 52, 56, 62, 72, 78, 84],
    trendSecondary: [28, 34, 38, 44, 48, 54, 58, 65],
    summaryCenter: 'Health',
    summaryLabel: 'Sample Mix',
    segments: [
      { label: 'Preventive', pct: 40, color: '#0A8585' },
      { label: 'Maternal', pct: 26, color: '#4C6EF5' },
      { label: 'Community', pct: 20, color: '#F5B73B' },
      { label: 'Surveillance', pct: 14, color: '#F06449' },
    ],
  },
  reporting: {
    key: 'reporting',
    label: 'Reporting',
    kpis: [
      { label: 'Tables', value: 'Summary', tag: 'Formatted', accent: '#0A8585' },
      { label: 'Visuals', value: 'Charts', tag: 'Clear', accent: '#F5B73B' },
      { label: 'Notes', value: 'Methods', tag: 'Auditable', accent: '#4C6EF5' },
      { label: 'Export', value: 'Briefs', tag: 'Shareable', accent: '#F06449' },
    ],
    performance: [
      { period: 'P1', seriesA: 72, seriesB: 60 },
      { period: 'P2', seriesA: 76, seriesB: 66 },
      { period: 'P3', seriesA: 70, seriesB: 62 },
      { period: 'P4', seriesA: 82, seriesB: 74 },
      { period: 'P5', seriesA: 86, seriesB: 78 },
      { period: 'P6', seriesA: 90, seriesB: 82 },
      { period: 'P7', seriesA: 88, seriesB: 80 },
    ],
    seriesALabel: 'Current Cycle (Sample)',
    seriesBLabel: 'Prior Cycle (Sample)',
    details: [
      { label: 'Audience', value: 'Program Leads' },
      { label: 'Structure', value: 'Indicator Grid' },
      { label: 'Reproducibility', value: 'Scripted' },
      { label: 'Format', value: 'Tables & PDF' },
      { label: 'Data Mode', value: 'Illustrative' },
    ],
    trendBadge: 'Illustrative',
    trendPrimary: [64, 68, 70, 75, 79, 82, 86, 89],
    trendSecondary: [52, 56, 58, 63, 66, 70, 74, 78],
    summaryCenter: 'Pack',
    summaryLabel: 'Outputs',
    segments: [
      { label: 'Tables', pct: 36, color: '#0A8585' },
      { label: 'Charts', pct: 28, color: '#4C6EF5' },
      { label: 'Briefs', pct: 22, color: '#F5B73B' },
      { label: 'Codebook', pct: 14, color: '#F06449' },
    ],
  },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Program Scoping',
    subtitle: 'Clarifying questions, indicators & design',
  },
  {
    step: '02',
    title: 'Data Preparation',
    subtitle: 'Cleaning, structuring & quality checks',
  },
  {
    step: '03',
    title: 'Statistical Analysis',
    subtitle: 'Biostatistical & M&E modeling',
  },
  {
    step: '04',
    title: 'Clear Reporting',
    subtitle: 'Actionable findings for health teams',
  },
];

export const WORK_AREA_TILES: WorkAreaTile[] = [
  {
    id: 'study',
    name: 'Study & Sampling Design',
    shortLabel: 'Study Design',
    servicePillar: 'Biostatistics',
    description:
      'Structuring feasible sampling frames, power calculations, and analytical plans before field data collection begins.',
    focusTag: 'Biostatistics',
  },
  {
    id: 'me_framework',
    name: 'M&E Frameworks & Logframes',
    shortLabel: 'M&E Plans',
    servicePillar: 'Monitoring & Evaluation',
    description:
      'Defining measurable program indicators, targets, data sources, and tracking matrices for NGO and donor reporting.',
    focusTag: 'Monitoring & Evaluation',
  },
  {
    id: 'surveys',
    name: 'Public Health Surveys',
    shortLabel: 'Health Surveys',
    servicePillar: 'Public Health Data Analytics',
    description:
      'Organizing household, facility, and community survey datasets with systematic validation and codebook documentation.',
    focusTag: 'Public Health Analytics',
  },
  {
    id: 'indicators',
    name: 'Routine Indicator Tracking',
    shortLabel: 'Indicators',
    servicePillar: 'Monitoring & Evaluation',
    description:
      'Establishing consistent monthly and quarterly indicator workflows to surface implementation progress and gaps early.',
    focusTag: 'Monitoring & Evaluation',
  },
  {
    id: 'modeling',
    name: 'Biostatistical Modeling',
    shortLabel: 'Stat Modeling',
    servicePillar: 'Biostatistics',
    description:
      'Applying appropriate descriptive and inferential statistical methods to evaluate health interventions and outcomes.',
    focusTag: 'Biostatistics',
  },
  {
    id: 'briefs',
    name: 'Evidence Briefs & Visuals',
    shortLabel: 'Data Briefs',
    servicePillar: 'Public Health Data Analytics',
    description:
      'Translating complex statistical outputs into clear tables, charts, and plain-language summaries for health leaders.',
    focusTag: 'Public Health Analytics',
  },
];

export const WALKTHROUGH_STEPS = [
  {
    id: 'biostatistics-step',
    title: '01. Biostatistics',
    subtitle: 'Design & Inference',
    summary:
      'We work with health researchers and NGO program teams to structure sound study designs, calculate sample sizes, and conduct rigorous statistical analysis.',
    pillarLabel: 'Core Service',
    pillarValue: 'Biostatistics',
    points: [
      'Sample size and sampling strategy aligned to program objectives',
      'Clean, reproducible statistical analysis of health and survey datasets',
      'Clear interpretation of findings with transparent methodological notes',
    ],
  },
  {
    id: 'me-step',
    title: '02. Monitoring & Evaluation',
    subtitle: 'Frameworks & Tracking',
    summary:
      'We build practical M&E plans, indicator tracking systems, and baseline-to-endline evaluations so NGOs can measure progress reliably.',
    pillarLabel: 'Core Service',
    pillarValue: 'M&E Systems',
    points: [
      'Logical frameworks and clear indicator definitions for program teams',
      'Data quality checks and structured routine monitoring templates',
      'Comparative baseline, midterm, and endline evaluation reporting',
    ],
  },
  {
    id: 'analytics-step',
    title: '03. Public Health Data Analytics',
    subtitle: 'Evidence & Reporting',
    summary:
      'We harmonize routine health datasets and transform raw records into clear analytical tables and visual briefs that guide health interventions.',
    pillarLabel: 'Core Service',
    pillarValue: 'Health Analytics',
    points: [
      'Systematic cleaning and validation of multi-site public health data',
      'Trend and subgroup summaries across catchment areas and cohorts',
      'Readable charts and structured summaries for stakeholders and partners',
    ],
  },
];
