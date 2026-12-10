import type { UserProductResponse } from "@/app/types";

export type HomeClientProps = {
  accessToken: string;
};

export type ProductCardProps = {
  accessToken: string;
  product: UserProductResponse;
};
