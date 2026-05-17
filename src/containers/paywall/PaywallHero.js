import { Image, ParallaxHeader, SafeAreaView, Text, View } from '@neko-os/ui'

import PaywallReturnIcon from './PaywallReturnIcon'

export default function PaywallHero({ image, title, subtitle, showReturnIcon, modal }) {
  const IMAGE_HEIGHT = modal ? 180 : 280
  return (
    <>
      {image && (
        <ParallaxHeader height={IMAGE_HEIGHT} disableResistence>
          <Image source={image} height={IMAGE_HEIGHT} fullW br={0} />
        </ParallaxHeader>
      )}

      {showReturnIcon && (
        <SafeAreaView absolute top="sm" left="md" zIndex={100}>
          <PaywallReturnIcon modal={modal} />
        </SafeAreaView>
      )}

      <View brT="xxxl" bg="mainBG" marginT={-25} paddingH="md" gap="xs" paddingV="xl">
        <Text h2 strong center>
          {title}
        </Text>
        {subtitle && (
          <Text sm text3 center>
            {subtitle}
          </Text>
        )}
      </View>
    </>
  )
}
