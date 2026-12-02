import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/Clipboard'

/** Options for {@linkcode Clipboard.setString}. */
export interface SetStringOptions {
  /**
   * Marks the text as sensitive, such as a password or one-time code.
   * Android 13+ hides it from the clipboard preview. iOS keeps it off
   * Universal Clipboard so it stays on this device.
   */
  sensitive?: boolean
}

/** Reads and writes plain text on the system clipboard. */
@iOS({ language: 'swift', implementation: { className: 'HybridClipboard' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridClipboard' } })
export declare class Clipboard extends HybridObject {
  /** Replaces the clipboard contents with this text. */
  static setString(text: string, options?: SetStringOptions): void

  /**
   * Returns the clipboard text, or `undefined` when it holds no text.
   * On iOS 16+ the system may ask the user to allow pasting first.
   */
  static getString(): Promise<string | undefined>

  /** Checks for text without reading it, so iOS shows no paste prompt. */
  static hasString(): boolean

  /** Removes everything from the clipboard. */
  static clear(): void
}
