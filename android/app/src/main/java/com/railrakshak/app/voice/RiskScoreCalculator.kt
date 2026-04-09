package com.railrakshak.app.voice

import android.util.Log

/**
 * Calculates real-time risk score combining keyword analysis and ML predictions
 */
class RiskScoreCalculator {

    companion object {
        private const val TAG = "RiskScoreCalculator"
        private const val KEYWORD_WEIGHT = 0.6f
        private const val ML_WEIGHT = 0.4f
    }

    data class RiskScore(
        val score: Int,
        val level: String,
        val color: String,
        val confidence: Float,
        val explanation: String,
        val indicators: List<String>
    )

    fun calculateRisk(
        keywordScore: Int,
        mlScore: Float = 0f,
        indicators: List<String>
    ): RiskScore {
        // Combine keyword score and ML score
        val combinedScore = if (mlScore > 0) {
            ((keywordScore * KEYWORD_WEIGHT) + (mlScore * 100 * ML_WEIGHT)).toInt()
        } else {
            keywordScore
        }

        val finalScore = minOf(100, maxOf(0, combinedScore))
        
        val level = when {
            finalScore >= 70 -> "HIGH"
            finalScore >= 40 -> "MEDIUM"
            else -> "LOW"
        }

        val color = when {
            finalScore >= 70 -> "#F44336"
            finalScore >= 40 -> "#FF9800"
            else -> "#4CAF50"
        }

        val confidence = calculateConfidence(keywordScore, mlScore, indicators.size)
        
        val explanation = generateExplanation(finalScore, indicators, confidence)

        Log.d(TAG, "Risk calculated - Score: $finalScore, Level: $level, Confidence: $confidence")

        return RiskScore(
            score = finalScore,
            level = level,
            color = color,
            confidence = confidence,
            explanation = explanation,
            indicators = indicators
        )
    }

    private fun calculateConfidence(keywordScore: Int, mlScore: Float, indicatorCount: Int): Float {
        var confidence = 0f
        
        // Keyword confidence
        if (keywordScore > 0) {
            confidence += 0.3f
        }
        
        // ML confidence
        if (mlScore > 0) {
            confidence += 0.4f
        }
        
        // Indicator count confidence
        confidence += minOf(0.3f, indicatorCount * 0.1f)
        
        return minOf(1.0f, confidence)
    }

    private fun generateExplanation(score: Int, indicators: List<String>, confidence: Float): String {
        return when {
            score >= 70 -> {
                "⚠️ High risk of scam detected! " +
                "Caller is using ${indicators.joinToString(", ").lowercase()}. " +
                "Be extremely cautious and do not share personal information."
            }
            score >= 40 -> {
                "⚠️ Possible scam detected. " +
                "Detected: ${indicators.joinToString(", ").lowercase()}. " +
                "Verify caller identity before proceeding."
            }
            else -> {
                "✓ Low risk detected. Conversation appears normal. " +
                "Continue with caution."
            }
        }
    }

    fun shouldAlert(score: Int): Boolean {
        return score >= 40
    }

    fun getAlertMessage(score: Int, indicators: List<String>): String {
        return when {
            score >= 70 -> "🚨 SCAM ALERT: ${indicators.firstOrNull() ?: "High risk detected"}"
            score >= 40 -> "⚠️ WARNING: ${indicators.firstOrNull() ?: "Suspicious activity"}"
            else -> "✓ Safe"
        }
    }
}
