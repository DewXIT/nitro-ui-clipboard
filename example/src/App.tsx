// Test screen for nitro-ui-clipboard. Every button calls the API and prints the result in the status line.
import { useMemo, useState } from 'react'
import { TapGestureRecognizer, Text, View } from 'nitro-ui-renderer'
import { Clipboard } from 'nitro-ui-clipboard'

function Button({ label, onPress }: { label: string; onPress: () => void }) {
  const tap = useMemo(() => {
    const recognizer = new TapGestureRecognizer()
    recognizer.onTap = () => onPress()
    return recognizer
  }, [onPress])
  return (
    <Text layout={{ paddingVertical: 10, paddingHorizontal: 14, marginBottom: 4 }} fontSize={17} gestureRecognizers={[tap]}>
      {label}
    </Text>
  )
}

export function App() {
  const [log, setLog] = useState('Ready')
  const report = (line: string) => setLog(line)
  const fail = (error: unknown) => report(`Error: ${error instanceof Error ? error.message.split('\n')[0] : String(error)}`)

  return (
    <View layout={{ flex: 1, paddingTop: 80, paddingHorizontal: 24 }}>
      <Text fontSize={28} fontWeight="bold">nitro-ui-clipboard</Text>
      <Text layout={{ marginVertical: 12 }}>{log}</Text>
      <Button label="setString('nitro-test-123')" onPress={() => { Clipboard.setString('nitro-test-123'); report(`copied, hasString=${Clipboard.hasString()}`) }} />
      <Button label="setString(sensitive)" onPress={() => { Clipboard.setString('secret-456', { sensitive: true }); report(`sensitive copied, hasString=${Clipboard.hasString()}`) }} />
      <Button label="hasString()" onPress={() => report(`hasString=${Clipboard.hasString()}`)} />
      <Button label="getString()" onPress={() => { Clipboard.getString().then(text => report(`clipboard: ${text ?? '(empty)'}`), fail) }} />
      <Button label="clear()" onPress={() => { Clipboard.clear(); report(`cleared, hasString=${Clipboard.hasString()}`) }} />
    </View>
  )
}
