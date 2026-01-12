package com.fidelity.demo.tradereview.model;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class TradeReviewRequest {

  @NotBlank
  private String symbol;

  @NotNull
  private Side side;

  @Positive
  private int quantity;

  @NotNull
  @Positive
  private BigDecimal price;

  public TradeReviewRequest() {}

  public String getSymbol() { return symbol; }
  public void setSymbol(String symbol) { this.symbol = symbol; }

  public Side getSide() { return side; }
  public void setSide(Side side) { this.side = side; }

  public int getQuantity() { return quantity; }
  public void setQuantity(int quantity) { this.quantity = quantity; }

  public BigDecimal getPrice() { return price; }
  public void setPrice(BigDecimal price) { this.price = price; }
}
