export interface IncomingReportRecord {
  id_report: number;
  created_at: string;
  run: string;
  ready: string;
}

export interface IncomingReportListResponse {
  models: IncomingReportRecord[];
  totalRecords: number;
}
