export interface ApiResponse<T> {
  result: boolean;
  data: T;
  message: string;
  errors?: unknown;
  statusCode: number;
  errorCode?: string;
  traceId?: string;
}

export interface ServerFieldError {
  field: string;
  message: string;
}

export interface PaginatedData<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

export interface RequestOptions {
  retry?: 0;
  signal?: AbortSignal;
  headers?: Record<string, string>;
  /** Ghi đè timeout mặc định 30s của http client (ms) — cho API chờ lâu như AI chat. */
  timeout?: number;
}
