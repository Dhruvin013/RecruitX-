// Scoring Engine: The "120-to-3" Funnel Algorithm

export interface Submission {
    userId: string;
    code: string;
    language: string;
    executionTime: number; // in milliseconds
    testResults: TestResult[];
    timestamp: Date;
}

export interface TestResult {
    testCaseId: string;
    passed: boolean;
    executionTime: number;
    memoryUsed: number;
}

export interface CandidateScore {
    userId: string;
    proficiencyScore: number; // 0-100, based on test pass rate
    efficiencyScore: number; // 0-100, based on code efficiency/complexity
    timeScore: number; // 0-100, based on submission time
    totalScore: number; // Weighted average
    rank: number;
    status: "top3" | "top10" | "qualified" | "disqualified";
}

/**
 * Calculate proficiency score based on test case results
 * Weight: 50% of total score
 */
export function calculateProficiencyScore(testResults: TestResult[]): number {
    if (testResults.length === 0) return 0;

    const passedTests = testResults.filter(t => t.passed).length;
    const passRate = (passedTests / testResults.length) * 100;

    return Math.round(passRate);
}

/**
 * Calculate efficiency score based on execution time and memory
 * Weight: 30% of total score
 */
export function calculateEfficiencyScore(testResults: TestResult[]): number {
    if (testResults.length === 0) return 0;

    const avgExecutionTime = testResults.reduce((sum, t) => sum + t.executionTime, 0) / testResults.length;
    const avgMemory = testResults.reduce((sum, t) => sum + t.memoryUsed, 0) / testResults.length;

    // Benchmark thresholds (these would be calibrated based on problem difficulty)
    const timeThreshold = 1000; // ms
    const memoryThreshold = 50; // MB

    const timeScore = Math.max(0, 100 - (avgExecutionTime / timeThreshold) * 50);
    const memoryScore = Math.max(0, 100 - (avgMemory / memoryThreshold) * 50);

    return Math.round((timeScore + memoryScore) / 2);
}

/**
 * Calculate time score based on how quickly submission was made
 * Weight: 20% of total score
 */
export function calculateTimeScore(submissionTime: Date, challengeStartTime: Date, challengeDuration: number): number {
    const elapsedMinutes = (submissionTime.getTime() - challengeStartTime.getTime()) / (1000 * 60);
    const timePercentage = (elapsedMinutes / challengeDuration) * 100;

    // Faster submissions get higher scores
    return Math.round(Math.max(0, 100 - timePercentage));
}

/**
 * Main scoring function: Combines all scores with weights
 * Formula: (Proficiency * 0.5) + (Efficiency * 0.3) + (Time * 0.2)
 */
export function calculateTotalScore(
    proficiencyScore: number,
    efficiencyScore: number,
    timeScore: number
): number {
    const total = (proficiencyScore * 0.5) + (efficiencyScore * 0.3) + (timeScore * 0.2);
    return Math.round(total);
}

/**
 * Process all submissions and rank candidates
 */
export function rankCandidates(
    submissions: Submission[],
    challengeStartTime: Date,
    challengeDuration: number
): CandidateScore[] {
    const scores: CandidateScore[] = submissions.map(submission => {
        const proficiencyScore = calculateProficiencyScore(submission.testResults);
        const efficiencyScore = calculateEfficiencyScore(submission.testResults);
        const timeScore = calculateTimeScore(submission.timestamp, challengeStartTime, challengeDuration);
        const totalScore = calculateTotalScore(proficiencyScore, efficiencyScore, timeScore);

        return {
            userId: submission.userId,
            proficiencyScore,
            efficiencyScore,
            timeScore,
            totalScore,
            rank: 0, // Will be set after sorting
            status: "qualified", // Will be determined after ranking
        };
    });

    // Sort by total score (descending)
    scores.sort((a, b) => b.totalScore - a.totalScore);

    // Assign ranks and status
    scores.forEach((score, index) => {
        score.rank = index + 1;

        // Top 3 candidates
        if (index < 3) {
            score.status = "top3";
        }
        // Top 10% get mock interview invites
        else if (index < Math.ceil(scores.length * 0.1)) {
            score.status = "top10";
        }
        // Below threshold gets disqualified
        else if (score.totalScore < 60) { // 60% minimum threshold
            score.status = "disqualified";
        }
        else {
            score.status = "qualified";
        }
    });

    return scores;
}

/**
 * Automatically trigger mock interview invites for top 10%
 */
export function autoTriggerInterviews(scores: CandidateScore[]): string[] {
    return scores
        .filter(s => s.status === "top10" || s.status === "top3")
        .map(s => s.userId);
}

/**
 * Filter candidates below efficiency threshold
 */
export function applyEfficiencyFilter(scores: CandidateScore[], threshold: number = 70): CandidateScore[] {
    return scores.map(score => ({
        ...score,
        status: score.efficiencyScore < threshold ? "disqualified" : score.status,
    }));
}
