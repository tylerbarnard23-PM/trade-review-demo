package com.fidelity.demo.tradereview.api;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.fidelity.demo.tradereview.model.TradeReviewRequest;
import com.fidelity.demo.tradereview.model.TradeReviewResponse;
import com.fidelity.demo.tradereview.service.TradeReviewService;

import jakarta.validation.Valid;

@RestController
public class TradeReviewController {

  private final TradeReviewService tradeReviewService;

  public TradeReviewController(TradeReviewService tradeReviewService) {
    this.tradeReviewService = tradeReviewService;
  }

  @PostMapping("/api/trades/review")
  public TradeReviewResponse review(@Valid @RequestBody TradeReviewRequest request) {
    return tradeReviewService.review(request);
  }
}
