export interface JobList {
  order_id: string;
  type: string;
  status: 0 | 1 | 2;
  status_code: number;
  thumbnail: string;
  result_type: number;
  create_time: string;
  score: number;
  result_msg: string;
};