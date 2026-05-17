import { Button, Link, View, useTranslation } from '@neko-os/ui'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function PaywallFooter({ onPurchase, onRestore, loading, trialDays, footerPaddingB }) {
  const { t } = useTranslation('subscription')
  const { bottom } = useSafeAreaInsets()

  const ctaLabel = trialDays ? t('paywall.ctaTrial') : t('paywall.cta')

  return (
    <View gap="sm" padding="md" paddingB={footerPaddingB || Math.max(bottom / 2, 16)} borderT shadow={!footerPaddingB}>
      <Button label={ctaLabel} onPress={onPurchase} disabled={loading} loading={loading} />
      <Link label={t('paywall.restore')} onPress={onRestore} disabled={loading} xs text3 center underline />
    </View>
  )
}
