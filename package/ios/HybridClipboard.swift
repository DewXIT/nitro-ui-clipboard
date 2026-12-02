internal import NitroModules
internal import UIKit
internal import UniformTypeIdentifiers

final class HybridClipboard: HybridClipboardSpec {
  static func setString(text: String, options: SetStringOptions?) throws {
    let pasteboard = UIPasteboard.general
    if options?.sensitive == true {
      pasteboard.setItems(
        [[UTType.utf8PlainText.identifier: text]],
        options: [.localOnly: true]
      )
    } else {
      pasteboard.string = text
    }
  }

  static func getString() throws -> any Promise<String?> {
    let promise: any Promise<String?> = .pending()
    // Reading can show the paste prompt, so the result arrives asynchronously.
    DispatchQueue.main.async {
      promise.resolve(result: UIPasteboard.general.string)
    }
    return promise
  }

  static func hasString() throws -> Bool {
    return UIPasteboard.general.hasStrings
  }

  static func clear() throws {
    UIPasteboard.general.items = []
  }
}
