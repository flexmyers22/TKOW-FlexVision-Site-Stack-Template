# Ticket counter design
Rev A. Software simulation only, not a production scheduler.

A lottery selects an eligible task with probability weight / total eligible weight. With weights 75 and 25 the expected selection probabilities are 0.75 and 0.25. Equal time quanta are assumed. Short-run proportions fluctuate; they do not measure file completion, errors, payment or device behavior. The local application simulates a seeded series of draws and displays target and observed shares. Scheduler policy and file recognition are separate. Real job execution, deadlines, retries and measured service time require additional engineering.

References:
- Operating Systems: Three Easy Pieces, chapter 9, https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-lottery.pdf
- Waldspurger and Weihl, Lottery Scheduling (1994), https://www.usenix.org/conference/osdi-94/lottery-scheduling-flexible-proportional-share-resource-management

No private source imagery or personal metadata is included.
