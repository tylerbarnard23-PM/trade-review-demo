export type Side = "BUY" | "SELL";

export interface TradeReviewRequest {
  symbol: string;
  side: Side;
  quantity: number;
  price: number;
}

export type ReviewDecision = "APPROVED" | "REVIEW_NEEDED";

export interface TradeReviewResponse {
  decision: ReviewDecision;
  reasons: string[];
  notional: number;
  timestamp: string;
}
