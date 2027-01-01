# Flex-Vision OS — Linked-List Ticket Scheduler and Meter
**FV-OS-TICKET-SCHEDULER-001 | Rev A | 2027-01-01 | Proposed architecture; synthetic tests**

## Research basis
The public OSTEP chapter 9, section 9.3, and the original 1994 lottery scheduling paper explain cumulative-weight selection. This demonstration models the published 100/50/250 ticket example as a local software simulation. Nodes represent illustrative metadata, page identity and file package tasks. These mappings are proposed architectural choices, not claims about a textbook's implementation. No personal source images or private records are included.
 
## Mathematical model
Let eligible jobs have positive integer weights w_i. Define cumulative endpoints c_0=0 and c_i=sum_{k=1..i} w_k, total T=c_n. Draw integer r uniformly from 0 through T-1. Select the unique i satisfying c_(i-1) <= r < c_i. This yields probability w_i/T. The strict upper comparison matters: r=100 is B, not A, in the example. If T=0, return idle, not a random draw. Exclude blocked/completed/review nodes and zero-weight nodes. Reject negative, noninteger, duplicate IDs or overflow.

| Job | Tickets | Cumulative endpoint | Inclusive range | Expected selection |
|---|---:|---:|---|---:|
| A | 100 | 100 | 0–99 | 25% |
| B | 50 | 150 | 100–149 | 12.5% |
| C | 250 | 400 | 150–399 | 62.5% |
| Total | 400 | | | 100% |

For r=300, the counter is 100, then 150, then 400. The first two comparisons fail, and the third selects C. The counter is a **cumulative ticket endpoint**, not the number of completed jobs, a voltage/pressure meter, a time measure or a payment balance.

## Implementation
A node holds a job UID, label, assigned tickets, eligible state, worker type and next reference. Build a validated snapshot of the runnable list; compute T from that same snapshot. The Python prototype builds an acyclic list from a CSV; each selection walks at most n nodes, consuming O(n) time (validation/build likewise O(n)); snapshot space O(n), trace space O(n), selection extra space O(1) if tracing disabled. A prefix-sum array plus binary search can reduce lookup to O(log n) after O(n) rebuild; a Fenwick tree can support O(log n) point-weight updates and selection, with complexity and validation tradeoffs. Lock or version the snapshot in concurrent production (selection and queue claim must be atomic); an old winner is not permission to execute. A real scheduler may need a fair-queuing/aging policy and explicit deadlines for starvation/latency. Random selection has no deterministic short-term fairness guarantee.

The C demonstration uses an original deterministic linked-list traversal for r=300. The Python demo uses a reproducible pseudo-random generator for tests and statistics, not a security token generator. Simulation has no OS kernel scheduling control.

## Proposed FV-OS data flow
User-authorized file intake or read-only event → typed job metadata → validated eligible queue → cumulative ticket meter → NEXT / SELECT software branch → isolated worker selection → separate authorization/claim → output receipt/hash → independent completion validation → private event log → browser reporting.

Example node mappings: A = metadata .jdm/.json processing; B = page UID identity .html output; C = package preparation .zip/.eml. These are synthetic assignments, not automatic actions. File extensions cannot grant execution rights; unknown or executable files must be held for review. Ticket selection never sends email, creates a purchase, controls a motor, or switches a physical output. A chip/PLC/RTOS must separately handle real-time safety and hardware interlocks; browser and model layers cannot serve as safety controllers.

## Synthetic verification
Exhaustively enumerating all 400 draws produces exactly 100 A, 50 B, 250 C; this is a mapping proof for this fixed snapshot, not a random-run result. Seeded simulation of 10,000 draws produced A=2449 (24.49%), B=1181 (11.81%), C=6370 (63.70%). Short-run variation is expected. For job probability p and n independent draws, expected wins=np and standard deviation=sqrt(np(1-p)). Results are synthetic rather than real CPU usage or file completion. Actual service share needs measured durations, especially when work units have different cost. Record selection, dispatch, attempt, completion, validation and failure separately.

## Architecture and release controls
Use UUIDs as identity, not authentication; account-local weights normalize to global currency before queue selection. Temporary delegated weights require bounded leases and recovery; don't join accounts by display name. Link prior transfer tickets and asset UIDs by validated identifiers, reject replay/duplicate claim, use durable log and idempotency. The browser may show an authorized read-only view with the proposed route /scheduler/runs/{run_uid}, never the local disk path. No production route implemented. Authorize object access every request; use least privilege. No production deployment.

## Sources
- OSTEP chapter 9, https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-lottery.pdf (section 9.3)
- Waldspurger & Weihl, Lottery Scheduling (OSDI 1994), https://www.usenix.org/conference/osdi-94/lottery-scheduling-flexible-proportional-share-resource-management
- OWASP Authorization Cheat Sheet, https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
