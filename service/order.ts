import request from '@/utils/request';
import { OrderFood, OrderResponse } from './order_type';
import { getCurrentDate } from '@/utils/common';

/**
 * 获取订单列表
 * @param params 包含分页信息的参数（skip 和 pageSize）
 * @returns 订单列表
 */
export const getOrder = (params: { skip: number; pageSize: string }) => {
  return request.get<OrderResponse[]>('/order/getOrder', { params });
};

/**
 * 添加新订单
 * @param data 订单中的菜品列表
 * @returns 添加结果
 */
export const addOrder = (data: OrderFood[]) => {
  const date = getCurrentDate(); // 获取当前日期
  return request.post('/order/addOrder', { data: { date, num: data.length, foods: data } });
};

/**
 * 删除订单
 * @param id 订单ID
 * @returns 删除结果
 */
export const deleteOrder = (id: string) => {
  const data = { id };
  return request.delete('/order/deleteOrder', { data });
};
