import { acceptDepositQuote, createDepositQuote, uploadPaymentReceipt } from '@/lib/services/deposit';
import {
  AcceptQuoteResponse,
  CreateDepositQuoteRequest,
  DepositQuoteResponse,
  UploadPaymentReceiptRequest
} from '@/lib/types/deposit';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

/**
 * Hook to create a deposit quote
 * POST /deposit/quote
 */
export function useCreateDepositQuote() {
  const queryClient = useQueryClient();

  return useMutation<
    DepositQuoteResponse,
    ApiErrorResponse<DepositQuoteResponse>,
    CreateDepositQuoteRequest
  >({
    mutationKey: ['createDepositQuote'],
    mutationFn: (variables: CreateDepositQuoteRequest) => createDepositQuote(variables),
    onSuccess: () => {
      // Invalidate any relevant queries if needed
      queryClient.invalidateQueries({ queryKey: ['/deposit/quote'] });
    }
  });
}

/**
 * Hook to accept a deposit quote
 * POST /deposit/quote/:quoteId/order
 */
export function useAcceptDepositQuote() {
  const queryClient = useQueryClient();

  return useMutation<AcceptQuoteResponse, ApiErrorResponse<AcceptQuoteResponse>, number>({
    mutationKey: ['acceptDepositQuote'],
    mutationFn: (quoteId: number) => acceptDepositQuote(quoteId),
    onSuccess: () => {
      // Invalidate any relevant queries if needed
      queryClient.invalidateQueries({ queryKey: ['/deposit/quote'] });
    }
  });
}

/**
 * Hook to upload payment receipt
 * POST /deposit/payment_receipt
 */
export function useUploadPaymentReceipt() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiErrorResponse<void>, UploadPaymentReceiptRequest>({
    mutationKey: ['uploadPaymentReceipt'],
    mutationFn: (variables: UploadPaymentReceiptRequest) => uploadPaymentReceipt(variables),
    onSuccess: () => {
      // Invalidate any relevant queries if needed
      queryClient.invalidateQueries({ queryKey: ['/deposit/payment_receipt'] });
    }
  });
}

