import { Alert } from 'react-native'
import { useTranslation } from '@neko-os/ui'
import { useState } from 'react'
import Purchases from 'react-native-purchases'

import { useSubscription } from '../../SubscriptionHandler'

export default function usePaywallActions() {
  const { t } = useTranslation('subscription')
  const { refresh } = useSubscription()
  const [loading, setLoading] = useState(false)

  async function handlePurchase(pkg) {
    if (!pkg || loading) return
    setLoading(true)
    try {
      await Purchases.purchasePackage(pkg)
    } catch (e) {
      if (!e.userCancelled) Alert.alert(t('paywall.errorTitle', { defaultValue: 'Error' }), e.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleRestore() {
    if (loading) return
    setLoading(true)
    try {
      await Purchases.restorePurchases()
      await refresh()
    } catch (e) {
      Alert.alert(t('paywall.errorTitle', { defaultValue: 'Error' }), e.message)
    } finally {
      setLoading(false)
    }
  }

  return { handlePurchase, handleRestore, loading }
}
