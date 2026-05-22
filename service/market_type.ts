/**
 * 菜品基础信息
 */
export interface Food {
  /** 菜品名称 */
  name: string;
  /** 菜品描述 */
  describe: string;
  /** 菜品做法/负担 */
  burden: string;
  /** 菜品图片路径 */
  image: string;
}

/**
 * 订单菜品信息（包含ID和数量）
 */
export interface OrderFood extends Food {
  /** 菜品ID */
  _id: string;
  /** 菜品数量 */
  value: number;
}

/**
 * 添加菜品请求
 */
export interface AddFoodRequest {
  /** 分类ID */
  categoryId: string;
  /** 菜品列表 */
  foods: Food[];
}

/**
 * 更新菜品请求（含图片）
 */
export interface UpdateFoodRequest extends Food {
  /** 当前分类ID */
  categoryId: string;
  /** 菜品ID */
  foodId: string;
  /** 目标分类ID */
  targetCategoryId: string;
  /** 旧图片路径 */
  oldImage: string;
}

/**
 * 更新菜品请求（不含图片）
 */
export interface UpdateFoodWithoutImageRequest {
  /** 当前分类ID */
  categoryId: string;
  /** 菜品ID */
  foodId: string;
  /** 目标分类ID */
  targetCategoryId: string;
  /** 菜品名称 */
  name: string;
  /** 菜品描述 */
  describe: string;
  /** 菜品做法/负担 */
  burden: string;
}

/**
 * 删除菜品请求
 */
export interface DeleteFoodRequest {
  /** 分类ID */
  categoryId: string;
  /** 菜品ID */
  foodId: string;
  /** 图片路径 */
  image: string;
}

/**
 * 创建分类请求
 */
export interface CreateCategoryRequest {
  /** 分类名称 */
  name: string;
  /** 分类图片 */
  image: string;
}

/**
 * 更新分类请求
 */
export interface UpdateCategoryRequest {
  /** 分类ID */
  id: string;
  /** 分类名称 */
  name: string;
  /** 分类图片 */
  image: string;
}

/**
 * 市场分类响应
 */
export interface MarketResponse {
  /** 分类ID */
  _id: string;
  /** 分类名称 */
  name: string;
  /** 分类图片 */
  image: string;
  /** 该分类下的菜品列表 */
  foods: OrderFood[];
}
