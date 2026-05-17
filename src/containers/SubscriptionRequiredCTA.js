import { BlurView, Button, View, useTranslation } from '@neko-os/ui'
import { useNavigation } from '@react-navigation/native'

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
      <BlurView absoluteFill center zIndex={10} intensity={18} onPress={() => navigate('subscription/active')}>
        {!hideButton && (
          <Button
            label={t('cta.unlock')}
            icon="trophy-fill"
            yellow
            size={size || 'xs'}
            {...buttonProps}
            onPress={() => navigate('subscription/active')}
          />
        )}
      </BlurView>
    </View>
  )
}
