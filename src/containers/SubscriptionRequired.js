import { Loading } from '@neko-os/ui'

import Paywall from './paywall/Paywall'
import { useSubscription } from './SubscriptionHandler'

export default function SubscriptionRequired({ children, disabled = false, modal, showReturn, footerPaddingB }) {
  const { isSubscribed, isLoading } = useSubscription()
  if (disabled || isSubscribed) return children
  if (isLoading) return <Loading />
  return <Paywall modal={modal} showReturn={showReturn} footerPaddingB={footerPaddingB} />
}
