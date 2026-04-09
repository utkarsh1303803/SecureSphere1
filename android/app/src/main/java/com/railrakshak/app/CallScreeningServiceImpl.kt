package com.railrakshak.app

import android.os.Build
import android.telecom.Call
import android.telecom.CallScreeningService
import androidx.annotation.RequiresApi
import android.util.Log
import android.os.Handler
import android.os.Looper

@RequiresApi(Build.VERSION_CODES.N)
class CallScreeningServiceImpl : CallScreeningService() {

    companion object {
        private const val TAG = "CallScreeningService"
        var onCallDetected: ((String) -> Unit)? = null
    }

    override fun onScreenCall(callDetails: Call.Details) {
        try {
            val phoneNumber = callDetails.handle?.schemeSpecificPart ?: "Unknown"
            
            Log.d(TAG, "=== INCOMING CALL DETECTED ===")
            Log.d(TAG, "Phone Number: $phoneNumber")
            Log.d(TAG, "Call Details: ${callDetails.handle}")

            // Notify the React Native module on main thread
            Handler(Looper.getMainLooper()).post {
                try {
                    onCallDetected?.invoke(phoneNumber)
                    Log.d(TAG, "Callback invoked successfully")
                } catch (e: Exception) {
                    Log.e(TAG, "Error invoking callback: ${e.message}", e)
                }
            }

            // Allow the call to proceed normally (don't block or silence)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                val response = CallResponse.Builder()
                    .setDisallowCall(false)
                    .setRejectCall(false)
                    .setSkipCallLog(false)
                    .setSkipNotification(false)
                    .build()

                respondToCall(callDetails, response)
                Log.d(TAG, "Call response sent - allowing call")
            }
        } catch (e: Exception) {
            Log.e(TAG, "Error in onScreenCall: ${e.message}", e)
        }
    }

    override fun onCreate() {
        super.onCreate()
        Log.d(TAG, "CallScreeningService created")
    }

    override fun onDestroy() {
        super.onDestroy()
        Log.d(TAG, "CallScreeningService destroyed")
    }
}
