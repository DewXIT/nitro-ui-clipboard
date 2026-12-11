# nitro-ui-clipboard

[![npm](https://img.shields.io/npm/v/nitro-ui-clipboard?cacheSeconds=3600)](https://www.npmjs.com/package/nitro-ui-clipboard)
[![CI](https://github.com/DewXIT/nitro-ui-clipboard/actions/workflows/ci.yml/badge.svg)](https://github.com/DewXIT/nitro-ui-clipboard/actions/workflows/ci.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Read and write the system clipboard in [NitroUI](https://github.com/margelo/nitro-ui) apps on iOS and Android.

<table>
  <tr>
    <th>iOS</th>
    <th>Android</th>
  </tr>
  <tr>
    <td><img src="https://raw.githubusercontent.com/DewXIT/nitro-ui-clipboard/main/.github/assets/demo-ios.gif" width="280" alt="Clipboard demo on iOS"></td>
    <td><img src="https://raw.githubusercontent.com/DewXIT/nitro-ui-clipboard/main/.github/assets/demo-android.gif" width="280" alt="Clipboard demo on Android"></td>
  </tr>
</table>

## Install

```sh
bun add nitro-ui-clipboard
bun run nitro-ui prepare
```

Then rebuild the native app.

## Use

```tsx
import { Clipboard } from 'nitro-ui-clipboard'

Clipboard.setString('Hello')
Clipboard.setString(code, { sensitive: true }) // passwords, one-time codes

if (Clipboard.hasString()) {
  const text = await Clipboard.getString() // string | undefined
}

Clipboard.clear()
```

## Platform behavior

- **Paste prompt (iOS 16+):** `getString()` may make the system ask the user to allow pasting. `hasString()` never shows the prompt, so use it to decide whether to show a Paste button.
- **`sensitive`:** Android 13+ hides the text from the clipboard preview. iOS keeps it off Universal Clipboard (`localOnly`).
- **Android 10+:** the clipboard is read while the app is in the foreground.
- **Android 13+:** the system shows its own confirmation after a copy.

## Compatibility

- NitroUI SDK `0.2.x` with `nitro-core` `1.0.0-alpha` (Nitro v1, `bare` environment). `nitro-core` is a peer dependency, so the library follows the SDK version your app uses.

## Related

More NitroUI modules from [DewXIT](https://dewxit.com): [`nitro-ui-haptics`](https://github.com/DewXIT/nitro-ui-haptics) · [`nitro-ui-share`](https://github.com/DewXIT/nitro-ui-share).

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/DewXIT/nitro-ui-clipboard/blob/main/CONTRIBUTING.md). The [`example/`](https://github.com/DewXIT/nitro-ui-clipboard/tree/main/example) app shows every API in a realistic screen.

## License

[MIT](LICENSE) © [DewXIT](https://dewxit.com) Marcin Falkowski
