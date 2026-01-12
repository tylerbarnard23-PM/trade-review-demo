import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { HealthResponse } from "../models/health.model";

@Injectable({ providedIn: "root" })
export class HealthService {
  private readonly baseUrl = "http://localhost:8080";

  constructor(private http: HttpClient) {}

  getHealth(): Observable<HealthResponse> {
    return this.http.get<HealthResponse>(`${this.baseUrl}/api/health`);
  }
}
