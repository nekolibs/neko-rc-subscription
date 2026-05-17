import { Button } from '@neko-os/ui'
import { useNavigation } from '@react-navigation/native'

export default function PaywallReturnIcon({ modal }) {
  const { goBack } = useNavigation()

  return <Button icon={modal ? 'close-line' : 'arrow-left-line'} ratio={1} xs color="mainBG" round onPress={goBack} />
}
