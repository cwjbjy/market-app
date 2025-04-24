export interface Food {
  name: string;
  describe: string;
  burden: string;
  image: string;
}

export interface OrderFood extends Food {
  _id: string;
  value: number;
}

export interface AddFoodRequest {
  categoryId: string;
  foods: Food[];
}

export interface UpdateFoodRequest extends Food {
  categoryId: string;
  foodId: string;
  targetCategoryId: string;
  oldImage: string;
}

export interface UpdateFoodWithoutImageRequest {
  categoryId: string;
  foodId: string;
  targetCategoryId: string;
  name: string;
  describe: string;
  burden: string;
}

export interface DeleteFoodRequest {
  categoryId: string;
  foodId: string;
  image: string;
}

export interface MarketResponse {
  _id: string;
  name: string;
  image: string;
  foods: OrderFood[];
}
