import {
  acceptDepositQuote,
  createBridgeKYC,
  createDepositQuote,
  getBridgeKYCStatus,
  getBridgeTermsOfServiceUrl,
  uploadPaymentReceipt
} from '@/lib/services/deposit';
import {
  AcceptQuoteResponse,
  BridgeKYCResponse,
  BridgeKYCStatusResponse,
  BridgeTermsOfServiceUrlResponse,
  CreateBridgeKYCRequest,
  CreateDepositQuoteRequest,
  DepositQuoteResponse,
  UploadPaymentReceiptRequest
} from '@/lib/types/deposit';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

/**
 * Hook to create a deposit quote
 * POST /deposit/quote
 */
export function useCreateDepositQuote() {
  const queryClient = useQueryClient();

  return useMutation<DepositQuoteResponse, ApiErrorResponse<DepositQuoteResponse>, CreateDepositQuoteRequest>(
    {
      mutationKey: ['createDepositQuote'],
      mutationFn: (variables: CreateDepositQuoteRequest) => createDepositQuote(variables),
      onSuccess: () => {
        // Invalidate any relevant queries if needed
        queryClient.invalidateQueries({ queryKey: ['/deposit/quote'] });
      }
    }
  );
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

/**
 * Hook to get Bridge KYC status
 * GET /kyc/bridge
 */
export function useBridgeKYCStatus(enabled: boolean = true) {
  return useQuery<BridgeKYCStatusResponse, ApiErrorResponse<BridgeKYCStatusResponse>>({
    queryKey: ['bridgeKYCStatus'],
    queryFn: () => getBridgeKYCStatus(),
    enabled,
    retry: 1
  });
}

/**
 * Hook to get Bridge terms of service URL
 * GET /payment_gateway/bridge/terms_of_service_url
 */
export function useBridgeTermsOfServiceUrl(enabled: boolean = true) {
  return useQuery<BridgeTermsOfServiceUrlResponse, ApiErrorResponse<BridgeTermsOfServiceUrlResponse>>({
    queryKey: ['bridgeTermsOfServiceUrl'],
    queryFn: () => getBridgeTermsOfServiceUrl(),
    enabled,
    retry: 1
  });
}

/**
 * Hook to create Bridge KYC with signed agreement ID
 * POST /kyc/bridge
 */
export function useCreateBridgeKYC() {
  const queryClient = useQueryClient();

  return useMutation<BridgeKYCResponse, ApiErrorResponse<BridgeKYCResponse>, CreateBridgeKYCRequest>({
    mutationKey: ['createBridgeKYC'],
    mutationFn: (variables: CreateBridgeKYCRequest) => createBridgeKYC(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bridgeKYCStatus'] });
    }
  });
}
