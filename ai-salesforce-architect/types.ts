


export interface KPI {
  name: string;
  improvement: string;
  explanation:string;
}

export interface ChartDataset {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
}

export interface ChartData {
    type: 'bar' | 'line' | 'radar';
    labels: string[];
    datasets: ChartDataset[];
}

export interface Chart {
  title: string;
  description: string;
  chartData: ChartData;
}


export interface ValueDriver {
  name: string;
  points: string[];
}

export interface ProjectedOutcome {
  metric: string;
  before: string; // textual representation e.g., "4 hours/week"
  after: string;  // textual representation e.g., "30 minutes/week"
  beforeValue: number; // numerical value for charting
  afterValue: number; // numerical value for charting
  unit: string; // e.g., "hours", "$", "%"
  positiveChangeIsGood: boolean; // true if an increase is better, false if a decrease is better
}


export interface UserView {
  name: string; // e.g., "Business User View (Executives & Managers)"
  points: string[];
}

export interface OrgHealthScore {
    score: number; // e.g., 85
    summary: string;
    benchmarking: string;
}

export interface ProactiveRecommendation {
    risk: string;
    recommendation: string;
}

export interface RoiTrackerMetric {
    metricToTrack: string;
    trackingMethod: string;
    target: string;
}

export interface Scorecard {
  metric: string;
  value: string;
  change?: string; // e.g., "+15%"
  isPositiveChange?: boolean; // To color the change indicator
}

export interface BulletChartData {
  label: string;
  actual: number;
  target: number;
  // Ranges like "Poor", "Average", "Good"
  ranges: {
    value: number; // The max value for this range
    color: string; // e.g., '#d1d5db', '#93c5fd', '#3b82f6'
  }[];
  unit?: string; // e.g., "$", "%", "days"
}

export interface GanttTask {
    id: string;
    name: string;
    start: string; // "YYYY-MM-DD"
    end: string; // "YYYY-MM-DD"
    dependencies?: string; // Comma-separated IDs
    progress: number; // 0-100
}

export interface GanttChartData {
    title: string;
    tasks: GanttTask[];
}


export interface Report {
  executiveSummary: string;
  valueDrivers: ValueDriver[];
  kpis: KPI[];
  projectedOutcomes: ProjectedOutcome[];
  userViews: UserView[];
  riskMitigation: string[];
  executiveScorecards: Scorecard[];
  kpiBulletCharts: BulletChartData[];
  roiOverTimeChart?: Chart;
  orgHealthScore: OrgHealthScore;
  proactiveRecommendations: ProactiveRecommendation[];
  roiTracker: RoiTrackerMetric[];
}

export interface Evaluation {
  potentialValue: string;
  marketComparison: string;
  freelanceCharge: {
    amount: string;
    justification: string;
  };
  marketingStrategy: string[];
  estimatedTime: string;
  marketBenchmarkChart?: Chart;
}

export interface Instruction {
  text: string;
  dueDate?: string;
  completed: boolean;
  expertNeeded?: boolean;
  expertJustification?: string;
}

export interface AiCoachPersona {
    persona: 'Executive' | 'Admin/Builder' | 'Sales/End-User';
    advice: string[];
}

export interface PitchDeckSlide {
    title: string;
    content: string[]; // bullet points
}

export interface PitchDeck {
    title: string;
    slides: PitchDeckSlide[];
}

export interface MetadataExport {
    packageXml: string;
    objectXml: string[]; // Array of strings, each being a full XML file for an object
}

export interface TestCase {
    userStory: string;
    acceptanceCriteria: string[];
    testScript: string;
}

export interface ObjectMapping {
    source: string;
    target: string;
    keyFields: string;
}

export interface DataMigrationPlan {
    strategy: string;
    objectMapping: ObjectMapping[];
    cleansingSteps: string[];
    recommendedTools: string[];
}

export interface FAQ {
    question: string;
    answer: string;
}

export interface TrainingCollateral {
    quickStartGuide: string[];
    faq: FAQ[];
}

export interface CertifiedExpert {
    companyName: string;
    specialty: string;
    website: string;
    justification: string;
}

export interface IntegrationPattern {
    name: string;
    systems: string[];
    description: string;
    diagram: string;
    steps: string[];
    dataGovernance: string;
}

export interface DataWarehouseRecommendation {
    platform: string;
    justification: string;
    etlPipelineSummary: string;
}

export interface AzureDatabaseRecommendation {
    services: { name: string; category: 'Database' | 'ETL' | 'Data Lake' | 'Analytics' }[];
    architectureDiagram: string; // SVG
    justification: string;
    costEstimation: string;
    securityAndCompliance: {
        feature: string;
        description: string;
    }[];
}

export interface ComplianceCheck {
    control: string; // e.g., 'NIST AC-3'
    standard: string; // e.g., 'NIST 800-53 (Access Control)'
    status: 'Met' | 'Needs Review' | 'Not Applicable';
    recommendation: string;
    details: string; // Detailed explanation of how the control is met
}


export interface ComplianceReport {
    summary: string;
    checks: ComplianceCheck[];
}

export interface SalesforceBuild {
  diagram: string;
  instructions: Instruction[];
  report: Report;
  evaluation: Evaluation;
  aiCoach: AiCoachPersona[];
  pitchDeck: PitchDeck;
  metadataExport: MetadataExport;
  testCases: TestCase[];
  dataMigrationPlan: DataMigrationPlan;
  trainingCollateral: TrainingCollateral;
  certifiedExperts: CertifiedExpert[];
  integrationPatterns?: IntegrationPattern[];
  dataWarehouseRecommendation?: DataWarehouseRecommendation;
  azureDatabaseRecommendation?: AzureDatabaseRecommendation;
  complianceReport?: ComplianceReport;
  implementationTimeline?: GanttChartData;
}

export interface PlanVersion {
  versionId: string;
  createdAt: string;
  build: SalesforceBuild;
  prompt: string;
  notes?: string;
}

export interface SavedPlan {
  id: string;
  createdAt: string;
  updatedAt: string;
  prompt: string; // The primary name/prompt for the plan
  versions: PlanVersion[];
}

export type UserRole = 'Admin' | 'Standard User';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  createdAt: any; // Firestore Timestamp
}

// FIX: Added missing BlueprintTemplate interface.
export interface BlueprintTemplate {
  id: string;
  createdAt: string;
  name: string;
  description: string;
  author: string;
  prompt: string;
  build: SalesforceBuild;
}

export interface CrmInteraction {
  id: string;
  type: 'Email' | 'Call' | 'Note' | 'AI Plan';
  date: string;
  content: string;
  author: 'User' | 'AI Agent';
  subject?: string; // For emails
}

export interface Lead {
  id?: string;
  companyName: string;
  contactPerson: string;
  title: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  reasonForOutreach: string;
  interactions?: CrmInteraction[];
}

export interface AiEmailDraft {
    subject: string;
    body: string;
}

export interface AiFollowUpPlan {
    steps: { title: string; description: string; }[];
}

export interface RefinedSummaryResponse {
    refinedSummary: string;
}