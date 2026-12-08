export interface UserResponse {
  id: string;
  name: string;
  email: string;
  avatar_path: string | null;
  business_description: string;
  created_at: string;
  updated_at: string;
}

export interface UserMutationResponse extends UserResponse {
  password: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  business_description: string;
  password: string;
  avatar?: File;
}

export type UpdateUserPayload = Partial<CreateUserPayload>;
