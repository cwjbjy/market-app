import {
  MarketResponse,
  AddFoodRequest,
  UpdateCategoryRequest,
  UpdateFoodRequest,
  UpdateFoodWithoutImageRequest,
  DeleteFoodRequest,
  CreateCategoryRequest,
} from './market_type';

import request from '@/utils/request';

/**
 * 获取所有分类及菜品
 * @returns 市场分类列表
 */
export const getFood = () => {
  return request.get<MarketResponse[]>('/market/getAll');
};

/**
 * 添加新菜品
 * @param data 包含分类ID和菜品信息的请求体
 * @returns 添加结果
 */
export const addFood = (data: AddFoodRequest) => {
  return request.put('/market/addFood', { data });
};

/**
 * 更新菜品信息（含图片）
 * @param data 包含菜品完整信息的请求体
 * @returns 更新结果
 */
export const updateFood = (data: UpdateFoodRequest) => {
  return request.put('/market/updateFood', { data });
};

/**
 * 更新菜品信息（不含图片）
 * @param data 包含菜品文本信息的请求体
 * @returns 更新结果
 */
export const updateFoodWithoutImage = (data: UpdateFoodWithoutImageRequest) => {
  return request.put('/market/updateFoodWithoutImage', { data });
};

/**
 * 批量更新菜品库存数量
 * @param data 包含菜品ID数组和数量
 * @returns 更新结果
 */
export const updateFoodWithNum = (data: { foodIds: string[]; num: number }) => {
  return request.put('/market/updateFoodWithNum', { data });
};

/**
 * 删除菜品
 * @param data 包含分类ID、菜品ID和图片路径的请求体
 * @returns 删除结果
 */
/**
 * 更新分类
 * @param data 包含分类ID、名称和图片的请求体
 * @returns 更新后的分类数据
 */
export const updateCategory = (data: UpdateCategoryRequest) => {
  return request.put<MarketResponse>('/market/updateCategory', { data });
};

/**
 * 删除菜品
 * @param data 包含分类ID、菜品ID和图片路径的请求体
 * @returns 删除结果
 */
export const deleteFood = (data: DeleteFoodRequest) => {
  return request.delete('/market/deleteFood', { data });
};

/**
 * 创建分类
 * @param data 包含分类名称和图片的请求体
 * @returns 创建后的分类数据
 */
export const addCategory = (data: CreateCategoryRequest) => {
  return request.post<MarketResponse>('/market/addCategory', { data });
};

/**
 * 删除分类
 * @param id 分类ID
 * @returns 删除结果
 */
export const deleteCategory = (id: string) => {
  return request.delete('/market/deleteCategory', { params: { id } });
};
