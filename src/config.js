import { Platform } from 'react-native'

export const RC_API_KEY =
  Platform.OS === 'ios' ? process.env.EXPO_PUBLIC_RC_API_KEY_IOS : process.env.EXPO_PUBLIC_RC_API_KEY_ANDROID
export const RC_ENTITLEMENT_ID = process.env.EXPO_PUBLIC_RC_ENTITLEMENT_ID || 'premium'
export const PRIVACY_POLICY_URL = process.env.EXPO_PUBLIC_PRIVACY_POLICY_URL
export const TERMS_OF_USE_URL = process.env.EXPO_PUBLIC_TERMS_OF_USE_URL

// Route that renders ActiveSubscriptionView, which shows the Paywall when the
// user is not subscribed. Used to imperatively open the paywall.
export const SUBSCRIPTION_ROUTE = 'subscription/active'
