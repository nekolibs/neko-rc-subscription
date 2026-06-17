import { BlurView, Button, View, useTranslation } from '@neko-os/ui'
import { useNavigation } from '@react-navigation/native'

import { SUBSCRIPTION_ROUTE } from '../config'
import { useIsSubscribed } from './SubscriptionHandler'

export default function SubscriptionRequiredCTA({
  children,
  disabled = false,
  hideButton = false,
  size,
  buttonProps,
  ...props
}) {
  const { t } = useTranslation('subscription')
  const { navigate } = useNavigation()
  const isSubscribed = useIsSubscribed()

  if (disabled || isSubscribed) return children

  return (
    <View relative hiddenOverflow {...props}>
      {children}
      <BlurView absoluteFill center zIndex={10} intensity={18} onPress={() => navigate(SUBSCRIPTION_ROUTE)}>
        {!hideButton && (
          <Button
            label={t('cta.unlock')}
            icon="trophy-fill"
            yellow
            size={size || 'xs'}
            {...buttonProps}
            onPress={() => navigate(SUBSCRIPTION_ROUTE)}
          />
        )}
      </BlurView>
    </View>
  )
}
