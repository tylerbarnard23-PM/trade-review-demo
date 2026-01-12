package com.fidelity.demo.tradereview.model;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public class TradeReviewResponse {

  private ReviewDecision decision;
  private List<String> reasons;
  private BigDecimal notional;
  private Instant timestamp;

  public TradeReviewResponse() {}

  public TradeReviewResponse(ReviewDecision decision, List<String> reasons, BigDecimal notional, Instant timestamp) {
    this.decision = decision;
    this.reasons = reasons;
    this.notional = notional;
    this.timestamp = timestamp;
  }

  public ReviewDecision getDecision() { return decision; }
  public void setDecision(ReviewDecision decision) { this.decision = decision; }

  public List<String> getReasons() { return reasons; }
  public void setReasons(List<String> reasons) { this.reasons = reasons; }

  public BigDecimal getNotional() { return notional; }
  public void setNotional(BigDecimal notional) { this.notional = notional; }

  public Instant getTimestamp() { return timestamp; }
  public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
}
