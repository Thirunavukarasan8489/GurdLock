package com.gurdlock.modules

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class AudioRecorderModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
  override fun getName(): String = "AudioRecorderModule"

  @ReactMethod
  fun startRecording(promise: Promise) {
    promise.reject("NOT_IMPLEMENTED", "MediaRecorder foreground service is not implemented yet")
  }

  @ReactMethod
  fun stopRecording(promise: Promise) {
    promise.reject("NOT_IMPLEMENTED", "MediaRecorder foreground service is not implemented yet")
  }
}
