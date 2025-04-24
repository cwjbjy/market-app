import request from '@/utils/request';
import { OrderFood, OrderResponse } from './order_type';
import { getCurrentDate } from '@/utils/common';

export const getOrder = () => {
  return request.get<OrderResponse[]>('/order/getAll');
};

export const addOrder = (data: OrderFood[]) => {
  const date = getCurrentDate(); // 获取当前日期
  return request.post('/order/addOrder', { date, num: data.length, foods: data });
};

export const deleteOrder = (id: string) => {
  const data = { id };
  return request.delete('/order/deleteOrder', data);
};
