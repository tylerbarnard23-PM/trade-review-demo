import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HealthService } from "./core/services/health.service";
import { HealthResponse } from "./core/models/health.model";
import { catchError, of, timeout } from "rxjs";
import { ChangeDetectorRef } from "@angular/core";


@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule],
  template: `
  <main style="font-family: system-ui; padding: 16px;">
    <h1 style="margin: 0;">Trade Review (Demo)</h1>
    <p style="margin: 6px 0 0; opacity: 0.75;">
      Angular + Spring Boot local integration
    </p>

    <section
      style="margin-top: 16px; padding: 12px; border: 1px solid #ddd; border-radius: 12px; max-width: 720px;"
    >
      <h2 style="margin: 0 0 8px; font-size: 16px;">Backend status</h2>

      <!-- Loading -->
      <p *ngIf="loading">Checking backend...</p>

      <!-- Error -->
      <div *ngIf="error" style="color:#b91c1c;">
        <strong>Backend unreachable:</strong> {{ error }}
      </div>

      <!-- Success -->
      <div *ngIf="health && !loading" style="display:grid; gap:6px;">
        <div><strong>Status:</strong> {{ health.status }}</div>
        <div><strong>Service:</strong> {{ health.service }}</div>
        <div><strong>Timestamp:</strong> {{ health.timestamp }}</div>
      </div>
    </section>
  </main>
`,
})
export class App implements OnInit {
  health: HealthResponse | null = null;
  loading = true;
  error: string | null = null;

 constructor(
  private healthService: HealthService,
  private cdr: ChangeDetectorRef
) {}


   ngOnInit(): void {
    console.log("App ngOnInit fired ✅");

    this.healthService
      .getHealth()
      .pipe(
        timeout(3000),
        catchError((err) => {
          console.error("Health request failed ❌", err);
          this.error = err?.message ?? String(err);
          this.loading = false;
          return of(null);
        })
      )
      .subscribe((res) => {
        console.log("Health response ✅", res);
        this.health = res;
        this.loading = false;

        this.cdr.detectChanges(); // 👈 force UI update
      });
  }
}

