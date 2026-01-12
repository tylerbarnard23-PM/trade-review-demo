package com.fidelity.demo.tradereview.rules;

import java.util.Optional;

import com.fidelity.demo.tradereview.model.TradeReviewRequest;

public interface TradeReviewRule {
  Optional<String> reviewReason(TradeReviewRequest trade);
}
