import {
  MarketResponse,
  AddFoodRequest,
  UpdateFoodRequest,
  UpdateFoodWithoutImageRequest,
  DeleteFoodRequest,
} from './market_type';

import request from '@/utils/request';

export const getFood = () => {
  return request.get<MarketResponse[]>('/getAll');
};

export const addFood = (data: AddFoodRequest) => {
  return request.put('/addFood', data);
};

export const updateFood = (data: UpdateFoodRequest) => {
  return request.put('/updateFood', data);
};

export const updateFoodWithoutImage = (data: UpdateFoodWithoutImageRequest) => {
  return request.put('/updateFoodWithoutImage', data);
};

export const deleteFood = (data: DeleteFoodRequest) => {
  return request.delete('/deleteFood', data);
};
