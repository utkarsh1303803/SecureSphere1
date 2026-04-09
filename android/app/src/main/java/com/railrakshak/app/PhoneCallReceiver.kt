package com.railrakshak.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.telephony.TelephonyManager
import android.util.Log
import android.os.Handler
import android.os.Looper

class PhoneCallReceiver : BroadcastReceiver() {

    companion object {
        private const val TAG = "PhoneCallReceiver"
        var onCallDetected: ((String) -> Unit)? = null
    }

    override fun onReceive(context: Context, intent: Intent) {
        try {
            val state = intent.getStringExtra(TelephonyManager.EXTRA_STATE)
            
            Log.d(TAG, "Phone state changed: $state")

            when (state) {
                TelephonyManager.EXTRA_STATE_RINGING -> {
                    // Incoming call detected!
                    val phoneNumber = intent.getStringExtra(TelephonyManager.EXTRA_INCOMING_NUMBER) ?: "Unknown"
                    
                    Log.d(TAG, "=== INCOMING CALL DETECTED (PhoneStateListener) ===")
                    Log.d(TAG, "Phone Number: $phoneNumber")

                    // Notify React Native on main thread
                    Handler(Looper.getMainLooper()).post {
                        try {
                            onCallDetected?.invoke(phoneNumber)
                            Log.d(TAG, "Callback invoked successfully")
                        } catch (e: Exception) {
                            Log.e(TAG, "Error invoking callback: ${e.message}", e)
                        }
                    }
                }
                TelephonyManager.EXTRA_STATE_OFFHOOK -> {
                    Log.d(TAG, "Call answered")
                }
                TelephonyManager.EXTRA_STATE_IDLE -> {
                    Log.d(TAG, "Call ended")
                }
            }
        } catch (e: Exception) {
            Log.e(TAG, "Error in onReceive: ${e.message}", e)
        }
    }
}
