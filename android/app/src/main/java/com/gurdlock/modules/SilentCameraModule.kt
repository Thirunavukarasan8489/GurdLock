package com.gurdlock.modules

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class SilentCameraModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
  override fun getName(): String = "SilentCameraModule"

  @ReactMethod
  fun capturePhoto(promise: Promise) {
    promise.reject("NOT_IMPLEMENTED", "CameraX silent capture foreground service is not implemented yet")
  }
}
