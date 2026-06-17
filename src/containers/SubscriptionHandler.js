import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import Purchases from 'react-native-purchases'
import { useNavigation } from '@react-navigation/native'

import { RC_API_KEY, RC_ENTITLEMENT_ID, SUBSCRIPTION_ROUTE } from '../config'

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

/**
 * Returns an action wrapper that only runs when the user is subscribed,
 * otherwise opens the paywall (navigates to `subscription/active`).
 *
 * Two equivalent call styles:
 *
 *   const action = useSubscribedAction(fn)   // bind the fn up front
 *   action(...args)                          // -> fn(...args) if subscribed
 *
 *   const action = useSubscribedAction()     // bind nothing
 *   action(fn, ...args)                      // -> fn(...args) if subscribed
 *
 * Returns the result of `fn` when subscribed, or `undefined` when the paywall
 * is shown instead.
 */
export function useSubscribedAction(boundFn) {
  const { isSubscribed, isLoading } = useSubscription()
  const { navigate } = useNavigation()

  return useCallback(
    (...args) => {
      const fn = boundFn || args[0]
      const fnArgs = boundFn ? args : args.slice(1)

      if (typeof fn !== 'function') {
        if (__DEV__) {
          console.warn(
            '[neko-rc-subscription] useSubscribedAction: no function to run — ' +
              'pass it to the hook `useSubscribedAction(fn)` or to the action `action(fn)`.',
          )
        }
        return undefined
      }

      // Subscription state not resolved yet: no-op rather than wrongly bouncing
      // an already-subscribed user to the paywall.
      if (isLoading) return undefined

      if (!isSubscribed) {
        navigate(SUBSCRIPTION_ROUTE)
        return undefined
      }

      return fn(...fnArgs)
    },
    [isSubscribed, isLoading, navigate, boundFn],
  )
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
