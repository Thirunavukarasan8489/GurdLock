package com.gurdlock.modules

import android.app.admin.DevicePolicyManager
import android.content.ComponentName
import android.content.Context
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.gurdlock.receivers.AdminReceiver

class DeviceAdminModule(private val reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
  override fun getName(): String = "DeviceAdminModule"

  private fun manager(): DevicePolicyManager = reactContext.getSystemService(Context.DEVICE_POLICY_SERVICE) as DevicePolicyManager

  private fun receiver(): ComponentName = ComponentName(reactContext, AdminReceiver::class.java)

  @ReactMethod
  fun isAdminActive(promise: Promise) {
    promise.resolve(manager().isAdminActive(receiver()))
  }

  @ReactMethod
  fun lockDevice(promise: Promise) {
    if (!manager().isAdminActive(receiver())) {
      promise.reject("ADMIN_INACTIVE", "Device admin is not active")
      return
    }
    manager().lockNow()
    promise.resolve(null)
  }

  @ReactMethod
  fun wipeDevice(promise: Promise) {
    if (!manager().isAdminActive(receiver())) {
      promise.reject("ADMIN_INACTIVE", "Device admin is not active")
      return
    }
    manager().wipeData(0)
    promise.resolve(null)
  }
}
