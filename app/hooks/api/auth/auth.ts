"use client";

import { refreshAuthToken, signIn } from "@/app/api/auth";
import type {
  AuthTokenResponse,
  RefreshTokenPayload,
  SignInPayload,
} from "@/app/types/api";
import { useMutation } from "@tanstack/react-query";

export function useSignIn() {
  return useMutation<AuthTokenResponse, Error, SignInPayload>({
    mutationFn: signIn,
  });
}

export function useRefreshAuthToken() {
  return useMutation<AuthTokenResponse, Error, RefreshTokenPayload>({
    mutationFn: refreshAuthToken,
  });
}
