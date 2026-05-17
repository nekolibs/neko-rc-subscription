import { Card, Link, Radio, Tag, Text, View, useTranslation } from '@neko-os/ui'

const TYPE_LABELS = {
  MONTHLY: 'monthly',
  ANNUAL: 'yearly',
  LIFETIME: 'lifetime',
}

function getTrialDays(introPrice) {
  if (!introPrice || introPrice.price > 0) return null
  const units = introPrice.periodNumberOfUnits || 0
  const unit = introPrice.periodUnit?.toUpperCase()
  if (unit === 'DAY') return units
  if (unit === 'WEEK') return units * 7
  if (unit === 'MONTH') return units * 30
  return units
}

function getSavePercent(monthlyPrice, annualPrice) {
  if (!monthlyPrice || !annualPrice) return null
  const yearlyFromMonthly = monthlyPrice * 12
  const percent = Math.round(((yearlyFromMonthly - annualPrice) / yearlyFromMonthly) * 100)
  return percent > 0 ? percent : null
}

export default function PaywallPlanCard({ pkg, selected, onSelect, monthlyPrice }) {
  const { t } = useTranslation('subscription')
  const product = pkg.product
  const typeKey = TYPE_LABELS[pkg.packageType] || pkg.packageType
  const label = t('paywall.' + typeKey, { defaultValue: typeKey })

  const trialDays = getTrialDays(product.introPrice)
  const savePercent = pkg.packageType === 'ANNUAL' ? getSavePercent(monthlyPrice, product.price) : null

  return (
    <Link onPress={() => onSelect(pkg)}>
      <Card
        row
        centerV
        padding="md"
        gap="md"
        bg={selected ? 'primary_op10' : 'overlayBG'}
        borderColor={selected ? 'primary' : 'divider'}
        border
        minH="xxl"
      >
        <Radio xs value={selected} />

        <View flex gap="xxs">
          <View row centerV gap="xs">
            <Text strong>{label}</Text>
            {savePercent && <Tag primary label={t('paywall.save', { percent: savePercent })} fill />}
            {trialDays && <Tag green label={t('paywall.freeTrial', { count: trialDays })} />}
          </View>
          {pkg.packageType === 'ANNUAL' && product.pricePerMonthString && (
            <Text xs text3>
              {t('paywall.perMonth', { price: product.pricePerMonthString })}
            </Text>
          )}
          {product.introPrice && product.introPrice.price > 0 && (
            <Text xs text3>
              {product.introPrice.priceString} intro
            </Text>
          )}
        </View>

        <Text strong>{product.priceString}</Text>
      </Card>
    </Link>
  )
}
