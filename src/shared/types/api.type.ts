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
  signal?: AbortSignal;
  headers?: Record<string, string>;
}
