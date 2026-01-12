package com.fidelity.demo.tradereview.rules;

import java.math.BigDecimal;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.fidelity.demo.tradereview.model.TradeReviewRequest;

@Component
public class HighNotionalRule implements TradeReviewRule {

  private static final BigDecimal THRESHOLD = new BigDecimal("100000"); // $100k

  @Override
  public Optional<String> reviewReason(TradeReviewRequest trade) {
    BigDecimal notional = trade.getPrice().multiply(BigDecimal.valueOf(trade.getQuantity()));
    if (notional.compareTo(THRESHOLD) >= 0) {
      return Optional.of("High notional value (>= $100,000)");
    }
    return Optional.empty();
  }
}
