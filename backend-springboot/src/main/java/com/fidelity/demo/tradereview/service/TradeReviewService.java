package com.fidelity.demo.tradereview.service;

import com.fidelity.demo.tradereview.model.TradeReviewRequest;
import com.fidelity.demo.tradereview.model.TradeReviewResponse;

public interface TradeReviewService {
  TradeReviewResponse review(TradeReviewRequest trade);
}
