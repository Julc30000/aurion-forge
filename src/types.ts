export type Priority = 'Niedrig' | 'Mittel' | 'Hoch' | 'Kritisch';
export type ReportStatus = 'Offen' | 'In Bearbeitung' | 'Erledigt';

export interface ProblemReport {
  id: string;
  category: string;
  station: string;
  description: string;
  priority: Priority;
  status: ReportStatus;
  createdAt: number;
  photo?: boolean;
}
