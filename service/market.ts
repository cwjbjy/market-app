import {
  MarketResponse,
  AddFoodRequest,
  UpdateFoodRequest,
  UpdateFoodWithoutImageRequest,
  DeleteFoodRequest,
} from './market_type';

import request from '@/utils/request';

export const getFood = () => {
  return request.get<MarketResponse[]>('/market/getAll');
};

export const addFood = (data: AddFoodRequest) => {
  return request.put('/market/addFood', { data });
};

export const updateFood = (data: UpdateFoodRequest) => {
  return request.put('/market/updateFood', { data });
};

export const updateFoodWithoutImage = (data: UpdateFoodWithoutImageRequest) => {
  return request.put('/market/updateFoodWithoutImage', { data });
};

export const updateFoodWithNum = (data: { foodIds: string[]; num: number }) => {
  return request.put('/market/updateFoodWithNum', { data });
};

export const deleteFood = (data: DeleteFoodRequest) => {
  return request.delete('/market/deleteFood', { data });
};
