export interface OrderFood {
  _id: string;
  name: string;
  describe: string;
  burden: string;
  image: string;
  value: number;
}

export interface OrderResponse {
  _id: string;
  date: string;
  foods: OrderFood[];
}
