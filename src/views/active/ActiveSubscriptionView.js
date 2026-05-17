import { Button, Section, SectionItem, TopBar, View, useTranslation } from '@neko-os/ui'
import { Linking } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import dayjs from 'dayjs'

import { RC_ENTITLEMENT_ID } from '../../config'
import SubscriptionRequired from '../../containers/SubscriptionRequired'
import { useSubscription } from '../../containers/SubscriptionHandler'

function ActiveSubscriptionContent() {
  const { t } = useTranslation('subscription')
  const { customerInfo } = useSubscription()

  const entitlement = customerInfo?.entitlements?.active?.[RC_ENTITLEMENT_ID]

  async function handleManage() {
    if (customerInfo?.managementURL) await Linking.openURL(customerInfo.managementURL)
  }

  return (
    <View flex padding="md" gap="md">
      <Section>
        <SectionItem label={t('active.plan')} value={entitlement?.identifier || '-'} />
        {entitlement?.expirationDate ? (
          <SectionItem label={t('active.expires')} value={dayjs(entitlement.expirationDate).format('LL')} />
        ) : (
          <SectionItem label={t('active.expires')} value={t('active.lifetime')} />
        )}
      </Section>
      {customerInfo?.managementURL && <Button label={t('active.manage')} onPress={handleManage} />}
    </View>
  )
}

export default function ActiveSubscriptionView() {
  const { t } = useTranslation('subscription')
  const { goBack } = useNavigation()

  return (
    <View flex bg="mainBG">
      <SubscriptionRequired showReturn>
        <TopBar
          title={t('active.title')}
          left={<Button icon="arrow-left-s-line" ratio={1} mainBG onPress={goBack} />}
        />

        <ActiveSubscriptionContent />
      </SubscriptionRequired>
    </View>
  )
}
