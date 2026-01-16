# Loan Allocation Engine

##  Overview
This repository contains a solution for the **Loan Allocation Challenge**. The system matches a set of pre-defined loans to investors based on specific criteria (Risk Band, Category, and Available Funds), ensuring capital is deployed according to investor mandates.

##  Engineering Decisions & Trade-offs

Given the time constraints (60 minutes), I prioritized **algorithmic correctness and type safety** over boilerplate configuration. Below is a breakdown of the architectural decisions made during the session.

### 1. The Stack: Why TypeScript?
I initially considered a lightweight JavaScript implementation or a full NestJS/Express framework.
* **The Pivot:** I quickly switched to **TypeScript** instead of plain JavaScript.
* **The Reasoning:** In a Fintech context, handling financial data (amounts, risk bands) without strict type enforcement is a liability. Using interfaces for `Loan` and `Investor` prevents critical errors like currency string concatenation or invalid risk band assignments.
* **The Trade-off:** While setting up the TS environment consumed some initial time, the cost of a type error in a lending engine outweighs the setup cost.

### 2. File Structure & Configuration
You will notice the solution is consolidated into a single file (`main.ts`).
* **The Context:** After initializing the project, I encountered a `ts-node` module resolution mismatch due to a configuration drift in the local environment.
* **The Triage:** Rather than spending 15 minutes creating `tsconfig.json` paths, I made a pragmatic decision to consolidate the logic.
* **The Result:** This allowed me to focus the majority of the session on the **Matching Logic** and **Data Verification** (ensuring wallet balances update correctly) rather than fighting the build tool.

## Architecture & Logic

### The Allocation Algorithm
To simulate a scalable environment, the solution avoids naive iterative matching where possible.
1.  **Pre-Filtering:** The system aggregates investor criteria (Category & Risk) to filter candidates *before* attempting allocation.
2.  **Constraint Validation:** It validates hard constraints and soft constraints (Preferences).
3.  **State Management:** It maintains an in-memory ledger of investor balances to prevent over-allocation.

### Critique on Fairness
* **Current Behavior:** The algorithm assigns loans to the first valid investor found (`[0]`).
* **Observation:** In a production scenario, this creates a "First-Come-First-Served" bias, where large capital holders at the top of the list absorb the best inventory.
* **Proposed Fix:** A **Round-Robin** distribution or **Weighted Random** selection (based on remaining capital utilization) should be implemented to ensure fair market participation for smaller investors.

##  Future Roadmap: Handling Complex Rules (Dave & Albert)

The requirements for **Part II** (Dave: Max 30% Property, Albert: Complex Risk Logic) introduce conditional complexity that scales poorly with `if/else` statements.

For a production-grade system at **iBusiness Funding**, I would refactor this into a **Strategy Pattern** or **Rules Engine**:

1.  **InvestmentRule Interface:** Define a contract `matches(loan, investor): boolean`.
2.  **Modular Strategies:**
    * `PortfolioCompositionRule`: Checks if the portfolio exceeds 30% concentration.
    * `RiskGradeRule`: Handles complex logic (e.g., "Grade >= B").
3.  **Execution:** The `assignLoans` function would simply iterate over an array of rules attached to each investor profile. This allows Sales/Product teams to define new investor types without Engineering rewriting the core loop.

##  How to Run

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Execute the Engine:**
    ```bash
    npx ts-node src/main.ts
    ```

---
*Author's Note: This code was written under strict time constraints. The focus was on demonstrating the core logic, type safety, and identifying the architectural needs for scaling to complex investor rules.*
