export function decide(proposedCorrections: string[], confidence: number) {
  if (confidence >= 0.8) {
    return {
      requiresHumanReview: false,
      decision: "auto_apply"
    };
  }

  if (confidence >= 0.5) {
    return {
      requiresHumanReview: true,
      decision: "suggest_review"
    };
  }

  return {
    requiresHumanReview: true,
    decision: "escalate"
  };
}
