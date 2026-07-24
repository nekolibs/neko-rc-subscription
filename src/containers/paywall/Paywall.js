import {
  AnimatedTopBar,
  BlurView,
  Link,
  ReanimatedScrollHandler,
  ScrollView,
  Text,
  View,
  useReanimatedScroll,
  useTranslation,
} from '@neko-os/ui'
import { Linking, Platform } from 'react-native'
import { useState } from 'react'
import Animated from 'react-native-reanimated'

import { PRIVACY_POLICY_URL, TERMS_OF_USE_URL } from '../../config'

import { useSubscription } from '../SubscriptionHandler'
import PaywallFeatures from './PaywallFeatures'
import PaywallFooter from './PaywallFooter'
import PaywallHero from './PaywallHero'
import PaywallPlanCard from './PaywallPlanCard'
import PaywallReturnIcon from './PaywallReturnIcon'
import usePaywallActions from './_request/usePaywallActions'

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView)

function getAvailablePackages(offerings) {
  if (!offerings?.current) return []
  const { annual, monthly, lifetime } = offerings.current
  return [annual, monthly, lifetime].filter(Boolean)
}

function getTrialDays(pkg) {
  const intro = pkg?.product?.introPrice
  if (!intro || intro.price > 0) return null
  const units = intro.periodNumberOfUnits || 0
  const unit = intro.periodUnit?.toUpperCase()
  if (unit === 'DAY') return units
  if (unit === 'WEEK') return units * 7
  if (unit === 'MONTH') return units * 30
  return units
}

function PaywallLegalLinks({ t }) {
  if (!PRIVACY_POLICY_URL && !TERMS_OF_USE_URL) return null

  return (
    <View row center gap="xs" paddingV="md">
      {PRIVACY_POLICY_URL && (
        <Link onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}>
          <Text xs text3 underline>
            {t('paywall.privacyPolicy')}
          </Text>
        </Link>
      )}
      {PRIVACY_POLICY_URL && TERMS_OF_USE_URL && (
        <Text xs text4>
          ·
        </Text>
      )}
      {TERMS_OF_USE_URL && (
        <Link onPress={() => Linking.openURL(TERMS_OF_USE_URL)}>
          <Text xs text3 underline>
            {t('paywall.termsOfUse')}
          </Text>
        </Link>
      )}
    </View>
  )
}

function PaywallScrollContent({
  image,
  title,
  subtitle,
  features,
  packages,
  selectedPkg,
  onSelect,
  monthlyPrice,
  showReturnIcon,
  modal,
  t,
}) {
  const { scrollHandler } = useReanimatedScroll()

  return (
    <AnimatedScrollView onScroll={scrollHandler}>
      <PaywallHero image={image} title={title} subtitle={subtitle} showReturnIcon={showReturnIcon} modal={modal} />
      <PaywallFeatures features={features} />

      <View gap="xs" paddingH="md" paddingT="sm">
        {packages.map((pkg) => (
          <PaywallPlanCard
            key={pkg.identifier}
            pkg={pkg}
            selected={selectedPkg?.identifier === pkg.identifier}
            onSelect={onSelect}
            monthlyPrice={monthlyPrice}
          />
        ))}
      </View>
      <PaywallLegalLinks t={t} />
      <View height={200} />
    </AnimatedScrollView>
  )
}

export default function Paywall({ modal, showReturn, footerPaddingB }) {
  const { t } = useTranslation('subscription')
  const { offerings, paywallConfig } = useSubscription()
  const { handlePurchase, handleRestore, loading } = usePaywallActions()

  const packages = getAvailablePackages(offerings)
  const [selectedPkg, setSelectedPkg] = useState(() => packages[0] || null)

  const monthlyPrice = packages.find((p) => p.packageType === 'MONTHLY')?.product?.price
  const trialDays = getTrialDays(selectedPkg)

  const title = paywallConfig?.title || t('paywall.title')
  const subtitle = paywallConfig?.subtitle || t('paywall.subtitle')
  const image = paywallConfig?.image
  const features = paywallConfig?.features
  const showReturnIcon = modal || showReturn

  return (
    <View flex bg="mainBG">
      <ReanimatedScrollHandler>
        <AnimatedTopBar
          WrapperView={BlurView}
          title={title}
          subtitle={subtitle}
          slide
          shadow
          showAfter={230}
          useSafeArea={!(modal && Platform.OS === 'ios')}
          left={showReturnIcon && <PaywallReturnIcon modal={modal} />}
        />

        <PaywallScrollContent
          image={image}
          title={title}
          subtitle={subtitle}
          features={features}
          packages={packages}
          selectedPkg={selectedPkg}
          onSelect={setSelectedPkg}
          monthlyPrice={monthlyPrice}
          showReturnIcon={showReturnIcon}
          modal={modal}
          t={t}
        />
      </ReanimatedScrollHandler>

      <PaywallFooter
        onPurchase={() => handlePurchase(selectedPkg)}
        onRestore={handleRestore}
        loading={loading}
        trialDays={trialDays}
        footerPaddingB={footerPaddingB}
      />
    </View>
  )
}
