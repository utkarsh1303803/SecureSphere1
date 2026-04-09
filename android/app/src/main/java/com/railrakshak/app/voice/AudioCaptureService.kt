package com.railrakshak.app.voice

import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import android.util.Log
import kotlinx.coroutines.*

/**
 * Captures audio from microphone for real-time analysis
 * Uses AudioRecord API with 2-3 second chunking
 */
class AudioCaptureService {

    companion object {
        private const val TAG = "AudioCaptureService"
        private const val SAMPLE_RATE = 16000
        private const val CHANNEL_CONFIG = AudioFormat.CHANNEL_IN_MONO
        private const val AUDIO_FORMAT = AudioFormat.ENCODING_PCM_16BIT
        private const val CHUNK_DURATION_MS = 2000 // 2 seconds
    }

    private var audioRecord: AudioRecord? = null
    private var isRecording = false
    private var captureJob: Job? = null
    private val scope = CoroutineScope(Dispatchers.IO + SupervisorJob())

    var onAudioChunk: ((ByteArray) -> Unit)? = null
    var onError: ((String) -> Unit)? = null

    fun startCapture() {
        if (isRecording) {
            Log.w(TAG, "Already recording")
            return
        }

        try {
            val bufferSize = AudioRecord.getMinBufferSize(
                SAMPLE_RATE,
                CHANNEL_CONFIG,
                AUDIO_FORMAT
            )

            if (bufferSize == AudioRecord.ERROR || bufferSize == AudioRecord.ERROR_BAD_VALUE) {
                onError?.invoke("Failed to get buffer size")
                return
            }

            audioRecord = AudioRecord(
                MediaRecorder.AudioSource.VOICE_COMMUNICATION,
                SAMPLE_RATE,
                CHANNEL_CONFIG,
                AUDIO_FORMAT,
                bufferSize * 2
            )

            if (audioRecord?.state != AudioRecord.STATE_INITIALIZED) {
                onError?.invoke("AudioRecord initialization failed")
                return
            }

            audioRecord?.startRecording()
            isRecording = true

            Log.d(TAG, "Audio capture started")

            captureJob = scope.launch {
                captureAudio(bufferSize)
            }

        } catch (e: Exception) {
            Log.e(TAG, "Error starting capture: ${e.message}", e)
            onError?.invoke("Error: ${e.message}")
        }
    }

    private suspend fun captureAudio(bufferSize: Int) {
        val chunkSize = (SAMPLE_RATE * CHUNK_DURATION_MS / 1000) * 2 // 2 bytes per sample
        val buffer = ByteArray(chunkSize)

        while (isRecording && audioRecord != null) {
            try {
                val bytesRead = audioRecord?.read(buffer, 0, buffer.size) ?: 0

                if (bytesRead > 0) {
                    // Send audio chunk for processing
                    withContext(Dispatchers.Main) {
                        onAudioChunk?.invoke(buffer.copyOf(bytesRead))
                    }
                    
                    Log.d(TAG, "Audio chunk captured: $bytesRead bytes")
                }

                // Small delay to prevent overwhelming the system
                delay(100)

            } catch (e: Exception) {
                Log.e(TAG, "Error reading audio: ${e.message}", e)
                withContext(Dispatchers.Main) {
                    onError?.invoke("Read error: ${e.message}")
                }
                break
            }
        }
    }

    fun stopCapture() {
        isRecording = false
        captureJob?.cancel()

        try {
            audioRecord?.stop()
            audioRecord?.release()
            audioRecord = null
            Log.d(TAG, "Audio capture stopped")
        } catch (e: Exception) {
            Log.e(TAG, "Error stopping capture: ${e.message}", e)
        }
    }

    fun isCapturing(): Boolean = isRecording

    fun cleanup() {
        stopCapture()
        scope.cancel()
    }
}
