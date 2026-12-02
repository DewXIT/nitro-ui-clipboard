package com.margelo.nitro.nitrouilibs.clipboard

import android.content.ClipData
import android.content.ClipDescription
import android.content.ClipboardManager
import android.content.Context
import android.os.Build
import android.os.PersistableBundle
import com.margelo.nitro.core.Promise
import com.margelo.nitroui.runtime.NitroActivity
import com.margelo.nitroui.runtime.NitroActivityInitializer

/** Captures the application context before JavaScript starts. */
object ClipboardContext : NitroActivityInitializer {
  internal var application: Context? = null

  override fun onCreate(activity: NitroActivity) {
    application = activity.applicationContext
  }
}

class HybridClipboard : HybridClipboardSpec() {
  companion object : HybridClipboardSpec.Companion {
    private val manager: ClipboardManager
      get() {
        val context = ClipboardContext.application
          ?: throw IllegalStateException("nitro-ui-clipboard was used before the NitroActivity started.")
        return context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
      }

    override fun setString(text: String, options: SetStringOptions?) {
      val clip = ClipData.newPlainText("text", text)
      if (options?.sensitive == true) {
        val extras = PersistableBundle()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
          extras.putBoolean(ClipDescription.EXTRA_IS_SENSITIVE, true)
        } else {
          extras.putBoolean("android.content.extra.IS_SENSITIVE", true)
        }
        clip.description.extras = extras
      }
      manager.setPrimaryClip(clip)
    }

    override fun getString(): Promise<String?> {
      val clip = manager.primaryClip
      if (clip == null || clip.itemCount == 0) return Promise.resolved(null)
      val context = ClipboardContext.application
      val text = clip.getItemAt(0).coerceToText(context)?.toString()
      return Promise.resolved(text)
    }

    override fun hasString(): Boolean {
      val description = manager.primaryClipDescription ?: return false
      return description.hasMimeType(ClipDescription.MIMETYPE_TEXT_PLAIN) ||
        description.hasMimeType(ClipDescription.MIMETYPE_TEXT_HTML)
    }

    override fun clear() {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
        manager.clearPrimaryClip()
      } else {
        manager.setPrimaryClip(ClipData.newPlainText("", ""))
      }
    }
  }
}
