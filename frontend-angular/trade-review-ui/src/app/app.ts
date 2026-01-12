import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { catchError, of, timeout } from "rxjs";

import { HealthService } from "./core/services/health.service";
import { HealthResponse } from "./core/models/health.model";

import { TradeReviewService } from "./core/services/trade-review.service";
import { TradeReviewRequest, TradeReviewResponse, Side } from "./core/models/trade-review.model";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main style="font-family: system-ui; padding: 16px;">
      <h1 style="margin: 0;">Trade Review (Demo)</h1>
      <p style="margin: 6px 0 0; opacity: 0.75;">
        Angular + Spring Boot local integration (SOLID + Strategy)
      </p>

      <!-- Backend status -->
      <section style="margin-top: 16px; padding: 12px; border: 1px solid #ddd; border-radius: 12px; max-width: 900px;">
        <h2 style="margin: 0 0 8px; font-size: 16px;">Backend status</h2>

        <p *ngIf="healthLoading">Checking backend...</p>

        <div *ngIf="healthError" style="color:#b91c1c;">
          <strong>Backend unreachable:</strong> {{ healthError }}
        </div>

        <div *ngIf="health && !healthLoading" style="display:grid; gap:6px;">
          <div><strong>Status:</strong> {{ health.status }}</div>
          <div><strong>Service:</strong> {{ health.service }}</div>
          <div><strong>Timestamp:</strong> {{ health.timestamp }}</div>
        </div>
      </section>

      <!-- Trade review -->
      <section style="margin-top: 16px; padding: 12px; border: 1px solid #ddd; border-radius: 12px; max-width: 900px;">
        <h2 style="margin: 0 0 8px; font-size: 16px;">Trade review</h2>

        <form (ngSubmit)="submitReview()" style="display:grid; gap:10px; max-width: 520px;">
          <label style="display:grid; gap:6px;">
            <span>Symbol</span>
            <input name="symbol" [(ngModel)]="trade.symbol" required
              style="padding:8px; border:1px solid #ccc; border-radius:8px;" />
          </label>

          <label style="display:grid; gap:6px;">
            <span>Side</span>
            <select name="side" [(ngModel)]="trade.side"
              style="padding:8px; border:1px solid #ccc; border-radius:8px;">
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
          </label>

          <label style="display:grid; gap:6px;">
            <span>Quantity</span>
            <input type="number" name="quantity" [(ngModel)]="trade.quantity" min="1" required
              style="padding:8px; border:1px solid #ccc; border-radius:8px;" />
          </label>

          <label style="display:grid; gap:6px;">
            <span>Price</span>
            <input type="number" name="price" [(ngModel)]="trade.price" min="0.01" step="0.01" required
              style="padding:8px; border:1px solid #ccc; border-radius:8px;" />
          </label>

          <button type="submit" [disabled]="reviewLoading"
            style="padding:10px; border:1px solid #111; border-radius:10px; background:#111; color:#fff; cursor:pointer;">
            {{ reviewLoading ? "Reviewing..." : "Submit for review" }}
          </button>
        </form>

        <div *ngIf="reviewError" style="margin-top: 12px; color:#b91c1c;">
          <strong>Error:</strong> {{ reviewError }}
        </div>

        <div *ngIf="reviewResult" style="margin-top: 12px; padding: 12px; border-radius: 12px; border: 1px solid #ddd;">
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
            <strong>Decision:</strong>
            <span style="padding:4px 10px; border-radius:999px; border:1px solid #ccc;">
              {{ reviewResult.decision }}
            </span>
            <span style="opacity:.8;">Notional: {{ reviewResult.notional }}</span>
            <span style="opacity:.8;">Timestamp: {{ reviewResult.timestamp }}</span>
          </div>

          <div *ngIf="reviewResult.reasons?.length" style="margin-top: 10px;">
            <strong>Reasons</strong>
            <ul style="margin: 6px 0 0; padding-left: 18px;">
              <li *ngFor="let r of reviewResult.reasons">{{ r }}</li>
            </ul>
          </div>

          <div *ngIf="!reviewResult.reasons?.length" style="margin-top:10px; opacity:.85;">
            No review reasons. Trade auto-approved.
          </div>
        </div>
      </section>
    </main>
  `,
})
export class App implements OnInit {
  // Health
  health: HealthResponse | null = null;
  healthLoading = true;
  healthError: string | null = null;

  // Trade review
  trade: TradeReviewRequest = {
    symbol: "AAPL",
    side: "BUY" as Side,
    quantity: 1000,
    price: 150,
  };
  reviewResult: TradeReviewResponse | null = null;
  reviewLoading = false;
  reviewError: string | null = null;

  constructor(
    private healthService: HealthService,
    private tradeReviewService: TradeReviewService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.healthService
      .getHealth()
      .pipe(
        timeout(3000),
        catchError((err) => {
          this.healthError = err?.message ?? String(err);
          this.healthLoading = false;
          return of(null);
        })
      )
      .subscribe((res) => {
        this.health = res;
        this.healthLoading = false;
        this.cdr.detectChanges();
      });
  }

  submitReview(): void {
    this.reviewError = null;
    this.reviewResult = null;
    this.reviewLoading = true;

    this.tradeReviewService
      .reviewTrade(this.trade)
      .pipe(
        timeout(3000),
        catchError((err) => {
          this.reviewError = err?.message ?? String(err);
          this.reviewLoading = false;
          return of(null);
        })
      )
      .subscribe((res) => {
        this.reviewResult = res;
        this.reviewLoading = false;
        this.cdr.detectChanges();
      });
  }
}
