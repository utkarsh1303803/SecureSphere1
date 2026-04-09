package com.railrakshak.app.voice

import android.util.Log

/**
 * NLP-based keyword detection for scam indicators
 * Uses regex patterns and rule-based scoring
 */
class ScamKeywordDetector {

    companion object {
        private const val TAG = "ScamKeywordDetector"
        
        // Scam indicator keywords by category
        private val URGENCY_KEYWORDS = listOf(
            "immediately", "urgent", "right now", "hurry", "quick", "fast",
            "within 24 hours", "today only", "limited time", "expire"
        )
        
        private val FEAR_KEYWORDS = listOf(
            "arrest", "police", "legal action", "court", "lawsuit", "jail",
            "warrant", "investigation", "suspended", "blocked", "frozen"
        )
        
        private val AUTHORITY_KEYWORDS = listOf(
            "government", "officer", "department", "official", "ministry",
            "tax department", "income tax", "customs", "enforcement"
        )
        
        private val FINANCIAL_KEYWORDS = listOf(
            "bank account", "credit card", "payment", "transfer", "money",
            "refund", "prize", "lottery", "won", "claim", "deposit"
        )
        
        private val VERIFICATION_KEYWORDS = listOf(
            "verify", "confirm", "OTP", "password", "PIN", "CVV",
            "account number", "card details", "personal information"
        )
    }

    data class DetectionResult(
        val urgencyScore: Int = 0,
        val fearScore: Int = 0,
        val authorityScore: Int = 0,
        val financialScore: Int = 0,
        val verificationScore: Int = 0,
        val totalScore: Int = 0,
        val indicators: List<String> = emptyList(),
        val matchedKeywords: Map<String, List<String>> = emptyMap()
    )

    fun analyzeText(text: String): DetectionResult {
        if (text.isBlank()) {
            return DetectionResult()
        }

        val lowerText = text.lowercase()
        val indicators = mutableListOf<String>()
        val matchedKeywords = mutableMapOf<String, MutableList<String>>()

        // Check urgency keywords
        val urgencyMatches = URGENCY_KEYWORDS.filter { lowerText.contains(it) }
        val urgencyScore = urgencyMatches.size * 20
        if (urgencyMatches.isNotEmpty()) {
            indicators.add("Urgency tactics detected")
            matchedKeywords["urgency"] = urgencyMatches.toMutableList()
        }

        // Check fear keywords
        val fearMatches = FEAR_KEYWORDS.filter { lowerText.contains(it) }
        val fearScore = fearMatches.size * 25
        if (fearMatches.isNotEmpty()) {
            indicators.add("Fear-based language detected")
            matchedKeywords["fear"] = fearMatches.toMutableList()
        }

        // Check authority keywords
        val authorityMatches = AUTHORITY_KEYWORDS.filter { lowerText.contains(it) }
        val authorityScore = authorityMatches.size * 20
        if (authorityMatches.isNotEmpty()) {
            indicators.add("Authority impersonation detected")
            matchedKeywords["authority"] = authorityMatches.toMutableList()
        }

        // Check financial keywords
        val financialMatches = FINANCIAL_KEYWORDS.filter { lowerText.contains(it) }
        val financialScore = financialMatches.size * 25
        if (financialMatches.isNotEmpty()) {
            indicators.add("Financial request detected")
            matchedKeywords["financial"] = financialMatches.toMutableList()
        }

        // Check verification keywords
        val verificationMatches = VERIFICATION_KEYWORDS.filter { lowerText.contains(it) }
        val verificationScore = verificationMatches.size * 10
        if (verificationMatches.isNotEmpty()) {
            indicators.add("Verification scam pattern detected")
            matchedKeywords["verification"] = verificationMatches.toMutableList()
        }

        val totalScore = minOf(100, urgencyScore + fearScore + authorityScore + financialScore + verificationScore)

        Log.d(TAG, "Analysis complete - Total score: $totalScore, Indicators: ${indicators.size}")

        return DetectionResult(
            urgencyScore = minOf(20, urgencyScore),
            fearScore = minOf(25, fearScore),
            authorityScore = minOf(20, authorityScore),
            financialScore = minOf(25, financialScore),
            verificationScore = minOf(10, verificationScore),
            totalScore = totalScore,
            indicators = indicators,
            matchedKeywords = matchedKeywords
        )
    }

    fun getRiskLevel(score: Int): String {
        return when {
            score >= 70 -> "HIGH"
            score >= 40 -> "MEDIUM"
            else -> "LOW"
        }
    }

    fun getRiskColor(score: Int): String {
        return when {
            score >= 70 -> "#F44336" // Red
            score >= 40 -> "#FF9800" // Orange
            else -> "#4CAF50" // Green
        }
    }
}
