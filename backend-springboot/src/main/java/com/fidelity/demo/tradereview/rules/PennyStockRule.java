package com.fidelity.demo.tradereview.rules;

import java.math.BigDecimal;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.fidelity.demo.tradereview.model.TradeReviewRequest;

@Component
public class PennyStockRule implements TradeReviewRule {

  private static final BigDecimal PENNY_STOCK_PRICE = new BigDecimal("1.00");

  @Override
  public Optional<String> reviewReason(TradeReviewRequest trade) {
    if (trade.getPrice().compareTo(PENNY_STOCK_PRICE) < 0) {
      return Optional.of("Penny stock price (< $1.00)");
    }
    return Optional.empty();
  }
}
