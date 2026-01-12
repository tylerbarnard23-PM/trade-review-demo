# Trade Review (Demo)

A small full-stack demo that showcases clean architecture using
SOLID principles and the GoF Strategy pattern.

## Tech Stack
- Angular (standalone components)
- Spring Boot (Java 17)
- REST API with validation

## What This App Does
- Submit a trade (symbol, side, quantity, price)
- Backend evaluates trade risk using pluggable strategies
- Returns APPROVED or REVIEW_NEEDED with reasons

## Architecture Overview

Controller  
→ Service Interface  
→ Strategy Implementations  

Each review rule is isolated and extensible (Open/Closed Principle).

## Run Locally

### Backend
