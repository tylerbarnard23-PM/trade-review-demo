package com.fidelity.demo.tradereview.service;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.fidelity.demo.tradereview.model.ReviewDecision;
import com.fidelity.demo.tradereview.model.TradeReviewRequest;
import com.fidelity.demo.tradereview.model.TradeReviewResponse;
import com.fidelity.demo.tradereview.rules.TradeReviewRule;

@Service
public class DefaultTradeReviewService implements TradeReviewService {

  private final List<TradeReviewRule> rules;

  public DefaultTradeReviewService(List<TradeReviewRule> rules) {
    this.rules = rules; // Spring injects all @Component rules
  }

  @Override
  public TradeReviewResponse review(TradeReviewRequest trade) {
    List<String> reasons = new ArrayList<>();

    for (TradeReviewRule rule : rules) {
      rule.reviewReason(trade).ifPresent(reasons::add);
    }

    BigDecimal notional = trade.getPrice().multiply(BigDecimal.valueOf(trade.getQuantity()));
    ReviewDecision decision = reasons.isEmpty() ? ReviewDecision.APPROVED : ReviewDecision.REVIEW_NEEDED;

    return new TradeReviewResponse(decision, reasons, notional, Instant.now());
  }
}
