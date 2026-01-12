import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { TradeReviewRequest, TradeReviewResponse } from "../models/trade-review.model";

@Injectable({ providedIn: "root" })
export class TradeReviewService {
  private readonly baseUrl = "http://localhost:8080";

  constructor(private http: HttpClient) {}

  reviewTrade(payload: TradeReviewRequest): Observable<TradeReviewResponse> {
    return this.http.post<TradeReviewResponse>(
      `${this.baseUrl}/api/trades/review`,
      payload
    );
  }
}
