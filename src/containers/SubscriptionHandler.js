import React, { createContext, useContext, useEffect, useState } from 'react'
import Purchases from 'react-native-purchases'

import { RC_API_KEY, RC_ENTITLEMENT_ID } from '../config'

const SubscriptionContext = createContext({
  isSubscribed: false,
  isLoading: true,
  customerInfo: null,
  offerings: null,
  paywallConfig: null,
  refresh: async () => {},
})

export function useSubscription() {
  return useContext(SubscriptionContext)
}

export function useIsSubscribed() {
  return useContext(SubscriptionContext).isSubscribed
}

export default function SubscriptionHandler({ children, paywallConfig }) {
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [customerInfo, setCustomerInfo] = useState(null)
  const [offerings, setOfferings] = useState(null)

  async function refresh() {
    try {
      const info = await Purchases.getCustomerInfo()
      setCustomerInfo(info)
      setIsSubscribed(!!info?.entitlements?.active?.[RC_ENTITLEMENT_ID])
    } catch (_) {}
  }

  useEffect(() => {
    if (!RC_API_KEY) {
      setIsLoading(false)
      return
    }

    function handleCustomerInfo(info) {
      setCustomerInfo(info)
      setIsSubscribed(!!info?.entitlements?.active?.[RC_ENTITLEMENT_ID])
    }

    Purchases.configure({ apiKey: RC_API_KEY })

    ;(async () => {
      try {
        const [info, offeringsResult] = await Promise.all([
          Purchases.getCustomerInfo(),
          Purchases.getOfferings(),
        ])
        handleCustomerInfo(info)
        setOfferings(offeringsResult)
      } catch (_) {
      } finally {
        setIsLoading(false)
      }
    })()

    Purchases.addCustomerInfoUpdateListener(handleCustomerInfo)
    return () => Purchases.removeCustomerInfoUpdateListener(handleCustomerInfo)
  }, [])

  return (
    <SubscriptionContext.Provider
      value={{ isSubscribed, isLoading, customerInfo, offerings, paywallConfig, refresh }}
    >
      {children}
    </SubscriptionContext.Provider>
  )
}
