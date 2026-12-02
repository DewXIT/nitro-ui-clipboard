// nitro-ui-clipboard example: copy a promo code, copy a password securely, read the clipboard back.
import { useMemo, useRef, useState } from 'react'
import { TapGestureRecognizer, Text, View, type ViewRef } from 'nitro-ui-renderer'
import { Clipboard } from 'nitro-ui-clipboard'

const BACKGROUND = 0xf2f2f7ff
const CARD = 0xffffffff
const LABEL = 0x111111ff
const SECONDARY = 0x6b7280ff
const BLUE = 0x007affff
const GREEN = 0x34c759ff
const RED = 0xff3b30ff

function usePress(onPress: (view: ViewRef) => void) {
  return useMemo(() => {
    const recognizer = new TapGestureRecognizer()
    recognizer.onTap = (_, view) => {
      const v = view as ViewRef
      v.setScale(0.95, 0.95, 1)
      v.animateSpring(0.4, 0.6, () => v.setScale(1, 1, 1)).startAnimation()
      onPress(v)
    }
    return recognizer
  }, [onPress])
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View layout={{ marginTop: 22 }}>
      <Text color={SECONDARY} fontSize={13} layout={{ marginLeft: 16, marginBottom: 7 }}>{title.toUpperCase()}</Text>
      <View layout={{ padding: 16 }} style={{ background: CARD, cornerRadius: 14 }}>{children}</View>
    </View>
  )
}

function Button({ label, color, background, press }: { label: string; color: number; background: number; press: TapGestureRecognizer }) {
  return (
    <View gestureRecognizers={[press]} layout={{ paddingVertical: 9, paddingHorizontal: 16 }} style={{ background, cornerRadius: 18 }}>
      <Text color={color} fontSize={15} fontWeight="semibold">{label}</Text>
    </View>
  )
}

export function App() {
  const pasted = useRef<ViewRef>(null)
  const [copied, setCopied] = useState<'code' | 'password' | null>(null)
  const [content, setContent] = useState<string | null>(null)
  const [hasText, setHasText] = useState(Clipboard.hasString())

  const flash = (which: 'code' | 'password') => {
    setCopied(which)
    setHasText(Clipboard.hasString())
    setTimeout(() => setCopied(current => (current === which ? null : current)), 1600)
  }

  const copyCode = usePress(() => {
    Clipboard.setString('NITRO-2026')
    flash('code')
  })
  const copyPassword = usePress(() => {
    Clipboard.setString('h7#Lq2!vRz', { sensitive: true })
    flash('password')
  })
  const paste = usePress(() => {
    Clipboard.getString().then(text => {
      setContent(text ?? null)
      const p = pasted.current
      if (!p) return
      p.opacity = 0
      p.setTranslation(0, 8, 0)
      p.animateSpring(0.4, 0.8, () => {
        p.opacity = 1
        p.setTranslation(0, 0, 0)
      }).startAnimation()
    })
  })
  const clear = usePress(() => {
    Clipboard.clear()
    setContent(null)
    setHasText(Clipboard.hasString())
  })

  return (
    <View layout={{ flex: 1, paddingTop: 64, paddingHorizontal: 16 }} style={{ background: BACKGROUND }}>
      <Text color={LABEL} fontSize={34} fontWeight="bold" layout={{ marginLeft: 4 }}>Clipboard</Text>

      <Card title="Promo code">
        <View layout={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text color={LABEL} fontSize={24} fontWeight="bold">NITRO-2026</Text>
            <Text color={SECONDARY} fontSize={15}>20% off your next order</Text>
          </View>
          <Button
            label={copied === 'code' ? 'Copied ✓' : 'Copy'}
            color={copied === 'code' ? CARD : BLUE}
            background={copied === 'code' ? GREEN : 0x007aff1a}
            press={copyCode}
          />
        </View>
      </Card>

      <Card title="Wi-Fi password · sensitive">
        <View layout={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text color={LABEL} fontSize={17} fontWeight="semibold">Studio 5G</Text>
            <Text color={SECONDARY} fontSize={20}>••••••••••</Text>
          </View>
          <Button
            label={copied === 'password' ? 'Copied ✓' : 'Copy 🔒'}
            color={copied === 'password' ? CARD : BLUE}
            background={copied === 'password' ? GREEN : 0x007aff1a}
            press={copyPassword}
          />
        </View>
        <Text color={SECONDARY} fontSize={13} layout={{ marginTop: 10 }}>Stays on this device and out of clipboard previews.</Text>
      </Card>

      <Card title="Clipboard">
        <View layout={{ minHeight: 56, padding: 12, justifyContent: 'center' }} style={{ background: BACKGROUND, cornerRadius: 10 }}>
          <View ref={pasted}>
            <Text color={content ? LABEL : SECONDARY} fontSize={17} fontWeight={content ? 'semibold' : 'regular'}>
              {content ?? (hasText ? 'Text is ready to paste' : 'Clipboard is empty')}
            </Text>
          </View>
        </View>
        <View layout={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
          <Button label="Paste" color={CARD} background={BLUE} press={paste} />
          <Button label="Clear" color={RED} background={0xff3b301a} press={clear} />
        </View>
      </Card>
    </View>
  )
}
