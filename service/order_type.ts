/**
 * 订单菜品信息
 */
export interface OrderFood {
  /** 菜品ID */
  _id: string;
  /** 菜品名称 */
  name: string;
  /** 菜品描述 */
  describe: string;
  /** 菜品做法/负担 */
  burden: string;
  /** 菜品图片 */
  image: string;
  /** 菜品数量 */
  value: number;
}

/**
 * 订单响应信息
 */
export interface OrderResponse {
  /** 订单ID */
  _id: string;
  /** 订单日期 */
  date: string;
  /** 订单中的菜品列表 */
  foods: OrderFood[];
}
