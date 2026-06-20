export type ComponentType =
  | 'range'
  | 'toggle'
  | 'select'
  | 'metric'
  | 'action'
  | 'timeline';

export interface FeatureInput {
  id: string;
  label: string;
  value: number | boolean | string;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
}

export interface FeatureOutput {
  id: string;
  label: string;
  value: string;
  tone: 'positive' | 'neutral' | 'warning';
}

export interface UiComponentSpec {
  id: string;
  label: string;
  type: ComponentType;
  description: string;
}

export interface FeatureSpec {
  id: string;
  name: string;
  summary: string;
  inputs: FeatureInput[];
  outputs: FeatureOutput[];
  uiComponents: UiComponentSpec[];
}

export interface SimulationResult {
  outputs: FeatureOutput[];
  recommendation: string;
  confidence: number;
  timeline: Array<{
    time: string;
    title: string;
    detail: string;
  }>;
}

export type ComplianceStatus = 'pass' | 'review' | 'open';

export interface ComplianceCheck {
  id: string;
  label: string;
  standard: string;
  status: ComplianceStatus;
  note: string;
}

export interface ReviewerRole {
  id: string;
  role: string;
  owner: string;
  mandatory: boolean;
}
