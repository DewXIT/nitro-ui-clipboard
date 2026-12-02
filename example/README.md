# nitro-ui-clipboard example

A NitroUI app that uses `Clipboard` the way real apps do: copy a promo code, copy a Wi-Fi password with `sensitive: true`, then paste and clear the clipboard.

The library is installed from `../package`. After changing it, run `bun run example:sync` from the repository root and rebuild.

```sh
bun install
bun run start                          # dev server; press a or i to build and open
bun run android --device <adb-serial>
DEVELOPER_DIR=/Applications/Xcode-27.app/Contents/Developer bun run ios --device <simulator-udid>
```
