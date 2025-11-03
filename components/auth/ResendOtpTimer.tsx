import { RESEND_OTP_TIMEOUT_SECONDS } from '@/constants/api';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useSendOtp } from '@/lib/api/login/useLogin';
import i18n from '@/lib/i18n';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';

interface ResendOtpTimerProps {
  phoneNumber: string;
  onResendSuccess?: () => void;
  onError?: (error: string) => void;
}

export function ResendOtpTimer({ phoneNumber, onResendSuccess, onError }: ResendOtpTimerProps) {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { mutateAsync: sendOtp, isPending } = useSendOtp();
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  useEffect(() => {
    if (remainingSeconds <= 0) return;

    const timer = setInterval(() => {
      setRemainingSeconds((prev: number) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [remainingSeconds]);

  const handleResendOtp = useCallback(async () => {
    if (remainingSeconds > 0 || !phoneNumber) return;

    try {
      await sendOtp({
        phoneNumber,
        language: i18n.language,
        partnerId: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });

      setRemainingSeconds(RESEND_OTP_TIMEOUT_SECONDS);
      onResendSuccess?.();
    } catch (error) {
      onError?.(tCommon('errorSendingOtp'));
    }
  }, [remainingSeconds, phoneNumber, sendOtp, tCommon, onResendSuccess, onError]);

  if (remainingSeconds > 0) {
    return (
      <Text className="text-lg font-normal text-white">
        {tCommon('codeSent')} (
        {Math.floor(remainingSeconds / 60)
          .toString()
          .padStart(2, '0')}
        :{(remainingSeconds % 60).toString().padStart(2, '0')})
      </Text>
    );
  }

  return (
    <Text className="text-lg font-normal text-link" onPress={handleResendOtp}>
      {isPending ? tCommon('sendingOtp') : tCommon('resendOtp')}
    </Text>
  );
}
