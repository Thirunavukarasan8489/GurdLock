package com.gurdlock.modules

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class SimMonitorModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
  override fun getName(): String = "SimMonitorModule"

  @ReactMethod
  fun getSimInfo(promise: Promise) {
    val map = Arguments.createMap()
    map.putString("carrierName", "unknown")
    promise.resolve(map)
  }
}
