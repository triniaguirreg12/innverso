import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import {
    AcceptQuoteResponse,
    CreateDepositQuoteRequest,
    DepositQuoteResponse,
    UploadPaymentReceiptRequest
} from '@/lib/types/deposit';
import { ApiResponse } from 'apisauce';

/**
 * Create a deposit quote (initiate deposit)
 * POST /deposit/quote
 */
export const createDepositQuote = async (data: CreateDepositQuoteRequest): Promise<DepositQuoteResponse> => {
    const response = await api.post<DepositQuoteResponse, CreateDepositQuoteRequest>(`/deposit/quote`, data);
    const requestId = response.headers?.[REQUEST_ID_HEADER];
    if (requestId) {
        authActions.setRequestId(requestId);
    }

    if (response.ok && response.data) {
        return response.data;
    }

    throw new Error(response.problem || 'Failed to create deposit quote');
};

/**
 * Accept a deposit quote
 * POST /deposit/quote/:quoteId/order
 */
export const acceptDepositQuote = async (quoteId: number): Promise<AcceptQuoteResponse> => {
    console.log('[DEPOSIT] Accepting quote:', quoteId);
    const response = await api.post<AcceptQuoteResponse>(`/deposit/quote/${quoteId}/order`);

    console.log('[DEPOSIT] Accept quote response:', {
        ok: response.ok,
        status: response.status,
        problem: response.problem,
        data: response.data,
        originalError: response.originalError
    });

    const requestId = response.headers?.[REQUEST_ID_HEADER];
    if (requestId) {
        authActions.setRequestId(requestId);
    }

    if (response.ok && response.data) {
        console.log('[DEPOSIT] Quote accepted successfully:', response.data);
        return response.data;
    }

    // Log full error details
    console.error('[DEPOSIT] Accept quote failed:', {
        status: response.status,
        problem: response.problem,
        data: response.data,
        originalError: response.originalError
    });

    throw new Error(response.problem || 'Failed to accept deposit quote');
};

/**
 * Upload payment receipt
 * POST /deposit/payment_receipt
 */
export const uploadPaymentReceipt = async ({ orderId, file }: UploadPaymentReceiptRequest): Promise<void> => {
    const formData = new FormData();
    formData.append('orderId', orderId);
    formData.append('file', file as any);

    const response = await api.post<void>(`/deposit/payment_receipt`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });

    const requestId = response.headers?.[REQUEST_ID_HEADER];
    if (requestId) {
        authActions.setRequestId(requestId);
    }

    if (response.ok) {
        return;
    }

    throw new Error(response.problem || 'Failed to upload payment receipt');
};
