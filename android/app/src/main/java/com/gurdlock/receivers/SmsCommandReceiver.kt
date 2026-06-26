package com.gurdlock.receivers

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class SmsCommandReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    // SMS command handling is intentionally deferred until sender validation is implemented.
  }
}
