package com.railrakshak.app

import android.app.role.RoleManager
import android.content.Context
import android.os.Build
import android.util.Log
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule

class CallDetectionModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    companion object {
        private const val MODULE_NAME = "CallDetectionModule"
        private const val EVENT_CALL_DETECTED = "onIncomingCallDetected"
        private const val TAG = "CallDetectionModule"
        
        private var reactContextRef: ReactApplicationContext? = null
        
        fun sendEventToJS(phoneNumber: String) {
            Log.d(TAG, "sendEventToJS called with: ")
            reactContextRef?.let { context ->
                val params = Arguments.createMap().apply {
                    putString("phoneNumber", phoneNumber)
                    putDouble("timestamp", System.currentTimeMillis().toDouble())
                }
                
                try {
                    context
                        .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                        .emit(EVENT_CALL_DETECTED, params)
                    Log.d(TAG, "Event sent successfully")
                } catch (e: Exception) {
                    Log.e(TAG, "Error sending event: ", e)
                }
            } ?: Log.e(TAG, "React context is null!")
        }
    }

    init {
        Log.d(TAG, "CallDetectionModule initialized")
        reactContextRef = reactContext
        
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            CallScreeningServiceImpl.onCallDetected = { phoneNumber ->
                Log.d(TAG, "CallScreeningService callback: ")
                sendCallDetectedEvent(phoneNumber)
            }
        }
        
        PhoneCallReceiver.onCallDetected = { phoneNumber ->
            Log.d(TAG, "PhoneCallReceiver callback: ")
            sendCallDetectedEvent(phoneNumber)
        }
    }

    override fun getName(): String = MODULE_NAME

    @ReactMethod
    fun requestCallScreeningRole(promise: Promise) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            try {
                val roleManager = reactApplicationContext.getSystemService(Context.ROLE_SERVICE) as RoleManager
                
                if (roleManager.isRoleAvailable(RoleManager.ROLE_CALL_SCREENING)) {
                    if (!roleManager.isRoleHeld(RoleManager.ROLE_CALL_SCREENING)) {
                        val intent = roleManager.createRequestRoleIntent(RoleManager.ROLE_CALL_SCREENING)
                        currentActivity?.startActivityForResult(intent, 1001)
                        promise.resolve("Request sent to user")
                    } else {
                        promise.resolve("Already set as default caller ID app")
                    }
                } else {
                    promise.reject("UNAVAILABLE", "Call screening role not available on this device")
                }
            } catch (e: Exception) {
                promise.reject("ERROR", "Failed to request call screening role: ")
            }
        } else {
            promise.reject("VERSION_ERROR", "Call screening requires Android 10 (API 29) or higher")
        }
    }

    @ReactMethod
    fun checkCallScreeningPermission(promise: Promise) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            try {
                val roleManager = reactApplicationContext.getSystemService(Context.ROLE_SERVICE) as RoleManager
                val isHeld = roleManager.isRoleHeld(RoleManager.ROLE_CALL_SCREENING)
                promise.resolve(isHeld)
            } catch (e: Exception) {
                promise.reject("ERROR", "Failed to check permission: ")
            }
        } else {
            promise.resolve(false)
        }
    }

    @ReactMethod
    fun simulateIncomingCall(phoneNumber: String) {
        Log.d(TAG, "Simulate call: ")
        sendCallDetectedEvent(phoneNumber)
    }

    private fun sendCallDetectedEvent(phoneNumber: String) {
        Log.d(TAG, "sendCallDetectedEvent: ")
        val params = Arguments.createMap().apply {
            putString("phoneNumber", phoneNumber)
            putDouble("timestamp", System.currentTimeMillis().toDouble())
        }

        try {
            reactApplicationContext
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                .emit(EVENT_CALL_DETECTED, params)
            Log.d(TAG, "Event emitted successfully")
        } catch (e: Exception) {
            Log.e(TAG, "Error emitting event: ", e)
        }
    }

    @ReactMethod
    fun addListener(eventName: String) {
        Log.d(TAG, "addListener: ")
    }

    @ReactMethod
    fun removeListeners(count: Int) {
        Log.d(TAG, "removeListeners: ")
    }
}
