export type BatchStatus = '입력' | '진행' | '완료' | '확정';
export type ItemStatus = '미확정' | '확정';

export interface Batch {
  id: string;
  status: BatchStatus;
  total_items: number;
  created_at: string;
  updated_at: string;
}

export interface BatchItem {
  id: string;
  batch_id: string;
  item_name: string;
  quantity: number | null;
  unit: string | null;
  ref_page: string | null;
  matched_name: string | null;
  confidence: number | null;
  status: ItemStatus;
  is_modified: boolean;
  created_at: string;
  updated_at: string;
}

export type WorkflowStep = 1 | 2 | 3;

export interface ParsedLine {
  raw: string;
  itemName: string;
  isDuplicate: boolean;
  isEmpty: boolean;
}

export interface ParseSummary {
  totalLines: number;
  validItems: number;
  duplicates: number;
  emptyLines: number;
}

export interface MatchingLog {
  timestamp: Date;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning';
}

export interface MatchingProgress {
  phase: '인덱싱' | '매칭' | '추출' | '저장';
  current: number;
  total: number;
  percent: number;
}
