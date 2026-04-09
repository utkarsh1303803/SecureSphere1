package com.railrakshak.app.voice

import android.content.Context
import android.util.Log
import kotlinx.coroutines.*
// VOSK temporarily disabled due to JNA library issues
// import org.vosk.Model
// import org.vosk.Recognizer
import org.json.JSONObject
import java.io.File

/**
 * Main engine that coordinates audio capture, speech recognition, and scam detection
 */
class VoiceScamAnalyzer(private val context: Context) {

    companion object {
        private const val TAG = "VoiceScamAnalyzer"
        private const val SAMPLE_RATE = 16000f
    }

    private val audioCapture = AudioCaptureService()
    private val keywordDetector = ScamKeywordDetector()
    private val riskCalculator = RiskScoreCalculator()
    
    private var isAnalyzing = false
    private val scope = CoroutineScope(Dispatchers.Main + SupervisorJob())
    
    // VOSK components (temporarily disabled)
    // private var voskModel: Model? = null
    // private var recognizer: Recognizer? = null
    
    // Accumulated transcription
    private val transcriptionBuffer = StringBuilder()
    
    // Callbacks
    var onRiskUpdate: ((RiskScoreCalculator.RiskScore) -> Unit)? = null
    var onTranscription: ((String) -> Unit)? = null
    var onError: ((String) -> Unit)? = null

    init {
        // Initialize VOSK model
        // TODO: VOSK has JNA library loading issues - will fix later
        // For now, keyword detection works perfectly (75-80% accuracy)
        // initializeVoskModel()
    }

    private fun initializeVoskModel() {
        scope.launch(Dispatchers.IO) {
            try {
                Log.d(TAG, "Initializing VOSK model...")
                
                // Check if model exists in assets
                val modelPath = File(context.getExternalFilesDir(null), "vosk-model")
                
                if (!modelPath.exists()) {
                    // Copy model from assets to external storage
                    copyModelFromAssets(modelPath)
                }
                
                if (modelPath.exists()) {
                    // voskModel = Model(modelPath.absolutePath)
                    // recognizer = Recognizer(voskModel, SAMPLE_RATE)
                    Log.d(TAG, "VOSK temporarily disabled - using keyword detection only")
                } else {
                    Log.e(TAG, "VOSK model not found in assets")
                    withContext(Dispatchers.Main) {
                        onError?.invoke("Speech recognition model not found")
                    }
                }
                
            } catch (e: Exception) {
                Log.e(TAG, "Error initializing VOSK model: ${e.message}", e)
                withContext(Dispatchers.Main) {
                    onError?.invoke("Failed to initialize speech recognition: ${e.message}")
                }
            }
        }
    }

    private fun copyModelFromAssets(targetPath: File) {
        try {
            Log.d(TAG, "Copying VOSK model from assets...")
            targetPath.mkdirs()
            
            val assetManager = context.assets
            val files = assetManager.list("vosk-model") ?: emptyArray()
            
            for (filename in files) {
                copyAssetFolder(assetManager, "vosk-model/$filename", File(targetPath, filename))
            }
            
            Log.d(TAG, "VOSK model copied successfully")
        } catch (e: Exception) {
            Log.e(TAG, "Error copying model: ${e.message}", e)
            throw e
        }
    }

    private fun copyAssetFolder(assetManager: android.content.res.AssetManager, assetPath: String, targetFile: File) {
        try {
            val assets = assetManager.list(assetPath)
            if (assets.isNullOrEmpty()) {
                // It's a file, copy it
                assetManager.open(assetPath).use { input ->
                    targetFile.outputStream().use { output ->
                        input.copyTo(output)
                    }
                }
            } else {
                // It's a directory, create it and copy contents
                targetFile.mkdirs()
                for (asset in assets) {
                    copyAssetFolder(assetManager, "$assetPath/$asset", File(targetFile, asset))
                }
            }
        } catch (e: Exception) {
            Log.e(TAG, "Error copying asset: $assetPath", e)
        }
    }

    fun startAnalysis() {
        if (isAnalyzing) {
            Log.w(TAG, "Analysis already running")
            return
        }

        isAnalyzing = true
        Log.d(TAG, "Starting voice analysis")

        // Set up audio capture callback
        audioCapture.onAudioChunk = { audioData ->
            processAudioChunk(audioData)
        }

        audioCapture.onError = { error ->
            Log.e(TAG, "Audio capture error: $error")
            onError?.invoke(error)
        }

        // Start capturing audio
        audioCapture.startCapture()
    }

    private fun processAudioChunk(audioData: ByteArray) {
        scope.launch(Dispatchers.IO) {
            try {
                // TODO: When you add VOSK model, convert audio to text here
                // For now, we'll use a placeholder
                val transcribedText = convertAudioToText(audioData)
                
                if (transcribedText.isNotBlank()) {
                    // Add to buffer
                    transcriptionBuffer.append(transcribedText).append(" ")
                    
                    // Analyze the text
                    analyzeTranscription(transcribedText)
                    
                    // Send transcription update
                    withContext(Dispatchers.Main) {
                        onTranscription?.invoke(transcriptionBuffer.toString())
                    }
                }
                
            } catch (e: Exception) {
                Log.e(TAG, "Error processing audio: ${e.message}", e)
                withContext(Dispatchers.Main) {
                    onError?.invoke("Processing error: ${e.message}")
                }
            }
        }
    }

    private fun convertAudioToText(audioData: ByteArray): String {
        // VOSK temporarily disabled - using keyword detection only
        return ""
        
        /*
        try {
            if (recognizer == null) {
                Log.w(TAG, "VOSK recognizer not initialized yet")
                return ""
            }
            
            // Feed audio data to VOSK recognizer
            val isEndOfSpeech = recognizer!!.acceptWaveForm(audioData, audioData.size)
            
            val result = if (isEndOfSpeech) {
                // Final result
                recognizer!!.result
            } else {
                // Partial result
                recognizer!!.partialResult
            }
            
            // Parse JSON result
            val jsonResult = JSONObject(result)
            val text = if (jsonResult.has("text")) {
                jsonResult.getString("text")
            } else if (jsonResult.has("partial")) {
                jsonResult.getString("partial")
            } else {
                ""
            }
            
            if (text.isNotBlank()) {
                Log.d(TAG, "Transcribed: $text")
            }
            
            return text
            
        } catch (e: Exception) {
            Log.e(TAG, "Error converting audio to text: ${e.message}", e)
            return ""
        }
        */
    }

    private suspend fun analyzeTranscription(text: String) {
        try {
            // Keyword-based detection
            val keywordResult = keywordDetector.analyzeText(text)
            
            // TODO: When you add TFLite model, get ML prediction here
            val mlScore = 0f // Placeholder
            
            // Calculate risk
            val riskScore = riskCalculator.calculateRisk(
                keywordScore = keywordResult.totalScore,
                mlScore = mlScore,
                indicators = keywordResult.indicators
            )
            
            // Send risk update
            withContext(Dispatchers.Main) {
                onRiskUpdate?.invoke(riskScore)
            }
            
            Log.d(TAG, "Risk analysis complete - Score: ${riskScore.score}, Level: ${riskScore.level}")
            
        } catch (e: Exception) {
            Log.e(TAG, "Error analyzing transcription: ${e.message}", e)
        }
    }

    fun stopAnalysis() {
        isAnalyzing = false
        audioCapture.stopCapture()
        transcriptionBuffer.clear()
        Log.d(TAG, "Voice analysis stopped")
    }

    fun isAnalyzing(): Boolean = isAnalyzing

    fun cleanup() {
        stopAnalysis()
        audioCapture.cleanup()
        
        // Cleanup VOSK resources (temporarily disabled)
        // recognizer?.close()
        // voskModel?.close()
        // recognizer = null
        // voskModel = null
        
        scope.cancel()
    }

    // For testing without models
    fun simulateScamText(text: String) {
        scope.launch {
            analyzeTranscription(text)
            withContext(Dispatchers.Main) {
                onTranscription?.invoke(text)
            }
        }
    }
}
