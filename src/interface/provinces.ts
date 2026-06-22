export interface Province {
  id: number;
  name: string;
  code: string;
}

export interface ProvinceResponse {
  total: number;
  totalPage: number;
  page: number;
  items: Province[];
}