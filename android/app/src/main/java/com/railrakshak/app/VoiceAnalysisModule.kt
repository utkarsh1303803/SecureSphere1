package com.railrakshak.app

import android.Manifest
import android.content.pm.PackageManager
import androidx.core.content.ContextCompat
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.railrakshak.app.voice.VoiceScamAnalyzer

class VoiceAnalysisModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    companion object {
        private const val MODULE_NAME = "VoiceAnalysisModule"
        private const val EVENT_RISK_UPDATE = "onRiskUpdate"
        private const val EVENT_TRANSCRIPTION = "onTranscription"
        private const val EVENT_ERROR = "onError"
    }

    private var analyzer: VoiceScamAnalyzer? = null

    init {
        setupAnalyzer()
    }

    private fun setupAnalyzer() {
        analyzer = VoiceScamAnalyzer(reactApplicationContext).apply {
            onRiskUpdate = { riskScore ->
                sendRiskUpdate(riskScore)
            }
            
            onTranscription = { text ->
                sendTranscription(text)
            }
            
            onError = { error ->
                sendError(error)
            }
        }
    }

    override fun getName(): String = MODULE_NAME

    @ReactMethod
    fun startAnalysis(promise: Promise) {
        try {
            // Check microphone permission
            if (!hasMicrophonePermission()) {
                promise.reject("PERMISSION_DENIED", "Microphone permission not granted")
                return
            }

            analyzer?.startAnalysis()
            promise.resolve("Analysis started")
            
        } catch (e: Exception) {
            promise.reject("ERROR", "Failed to start analysis: ${e.message}")
        }
    }

    @ReactMethod
    fun stopAnalysis(promise: Promise) {
        try {
            analyzer?.stopAnalysis()
            promise.resolve("Analysis stopped")
        } catch (e: Exception) {
            promise.reject("ERROR", "Failed to stop analysis: ${e.message}")
        }
    }

    @ReactMethod
    fun isAnalyzing(promise: Promise) {
        try {
            val analyzing = analyzer?.isAnalyzing() ?: false
            promise.resolve(analyzing)
        } catch (e: Exception) {
            promise.reject("ERROR", "Failed to check status: ${e.message}")
        }
    }

    @ReactMethod
    fun checkMicrophonePermission(promise: Promise) {
        promise.resolve(hasMicrophonePermission())
    }

    @ReactMethod
    fun simulateScamText(text: String, promise: Promise) {
        try {
            analyzer?.simulateScamText(text)
            promise.resolve("Simulation started")
        } catch (e: Exception) {
            promise.reject("ERROR", "Simulation failed: ${e.message}")
        }
    }

    private fun hasMicrophonePermission(): Boolean {
        return ContextCompat.checkSelfPermission(
            reactApplicationContext,
            Manifest.permission.RECORD_AUDIO
        ) == PackageManager.PERMISSION_GRANTED
    }

    private fun sendRiskUpdate(riskScore: com.railrakshak.app.voice.RiskScoreCalculator.RiskScore) {
        val params = Arguments.createMap().apply {
            putInt("score", riskScore.score)
            putString("level", riskScore.level)
            putString("color", riskScore.color)
            putDouble("confidence", riskScore.confidence.toDouble())
            putString("explanation", riskScore.explanation)
            
            val indicatorsArray = Arguments.createArray()
            riskScore.indicators.forEach { indicatorsArray.pushString(it) }
            putArray("indicators", indicatorsArray)
            
            putDouble("timestamp", System.currentTimeMillis().toDouble())
        }

        reactApplicationContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(EVENT_RISK_UPDATE, params)
    }

    private fun sendTranscription(text: String) {
        val params = Arguments.createMap().apply {
            putString("text", text)
            putDouble("timestamp", System.currentTimeMillis().toDouble())
        }

        reactApplicationContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(EVENT_TRANSCRIPTION, params)
    }

    private fun sendError(error: String) {
        val params = Arguments.createMap().apply {
            putString("error", error)
            putDouble("timestamp", System.currentTimeMillis().toDouble())
        }

        reactApplicationContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(EVENT_ERROR, params)
    }

    @ReactMethod
    fun addListener(eventName: String) {
        // Required for event listeners
    }

    @ReactMethod
    fun removeListeners(count: Int) {
        // Required for event listeners
    }

    override fun onCatalystInstanceDestroy() {
        super.onCatalystInstanceDestroy()
        analyzer?.cleanup()
    }
}
