import { Icon, Text, View, useTranslation } from '@neko-os/ui'

export default function PaywallFeatures({ features }) {
  const { t } = useTranslation('subscription')

  if (!features?.length) return null

  return (
    <View paddingH="xl" paddingB="md">
      <View row paddingB="xs">
        <View flex />
        <Text xs text3 center width={40}>
          {t('paywall.free')}
        </Text>
        <Text xs strong center width={40} color="primary">
          {t('paywall.pro')}
        </Text>
      </View>

      {features.map((feature, i) => (
        <View key={i} row centerV paddingV="sm">
          <View flex row gap="sm" centerV>
            <Icon name={feature.icon || 'check-line'} size="sm" />
            <Text sm flex>
              {t(feature.label)}
            </Text>
          </View>
          <View width={40} center>
            {feature.free ? (
              <Icon name="checkbox-circle-fill" primary size="sm" />
            ) : (
              <Icon name="close-circle-fill" color="text4_op40" size="sm" />
            )}
          </View>
          <View width={40} center>
            <Icon name="checkbox-circle-fill" primary size="sm" />
          </View>
        </View>
      ))}
    </View>
  )
}
