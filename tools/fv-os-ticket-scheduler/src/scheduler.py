"""FV-OS educational scheduler. No I/O dispatch, email, hardware or network."""
import csv,json,random,uuid,pathlib
from dataclasses import dataclass
from collections import Counter
@dataclass(frozen=True)
class Job:
    uid:str
    label:str
    tickets:int
    state:str
    worker:str
@dataclass
class Node:
    job:Job
    next_node:object=None
ALLOWED={'metadata','page_identity','package_prepare'}
MAX_TOTAL=2**63-1
def build(jobs):
    seen=set(); eligible=[]; total=0
    for j in jobs:
        valid=uuid.UUID(j.uid)
        if str(valid)!=j.uid or valid.version!=4 or j.uid in seen:raise ValueError('Invalid or duplicate UID')
        seen.add(j.uid)
        if type(j.tickets)!=int or j.tickets<0 or j.tickets>MAX_TOTAL:raise ValueError('Invalid tickets')
        if j.state not in ('runnable','blocked','completed','review'):raise ValueError('Unknown state')
        if j.worker not in ALLOWED:raise ValueError('Unrecognized worker')
        if j.state=='runnable' and j.tickets>0:
            total+=j.tickets
            if total>MAX_TOTAL:raise ValueError('Total exceeds bound')
            eligible.append(j)
    head=None
    for j in reversed(eligible):head=Node(j,head)
    return head,total
def select(head,total,draw):
    if total==0:
        if head is not None or draw is not None:raise ValueError('Invalid idle state')
        return None,[]
    if type(draw)!=int or not 0<=draw<total:raise ValueError('Draw out of range')
    current=head;counter=0;trace=[]
    while current is not None:
        job=current.job;before=counter;counter+=job.tickets
        hit=draw<counter
        trace.append({'job_uid':job.uid,'job':job.label,'counter_before':before,'tickets':job.tickets,'counter_after':counter,'draw':draw,'branch':'SELECT' if hit else 'NEXT'})
        if hit:return job,trace
        current=current.next_node
    raise RuntimeError('Snapshot invariant violated')
def run(jobs,draw=None,seed=42):
    head,total=build(jobs)
    if total and draw is None:draw=random.Random(seed).randrange(total)
    winner,trace=select(head,total,draw)
    return {'classification':'synthetic','total_tickets':total,'draw':draw,'selected_uid':winner.uid if winner else None,'selected_job':winner.label if winner else None,'proposed_worker':winner.worker if winner else None,'status':'selected_simulation' if winner else 'idle','trace':trace,'dispatch_authorized':False,'physical_outputs':False,'completion_verified':False}
def simulate(jobs,n,seed):
    if type(n)!=int or not 1<=n<=100000:raise ValueError('Invalid sample size')
    head,total=build(jobs)
    if not total:return {'classification':'synthetic','draws':0,'requested_draws':n,'counts':{},'seed':seed}
    rng=random.Random(seed);counts=Counter()
    for _ in range(n):
        job,_=select(head,total,rng.randrange(total));counts[job.label]+=1
    return {'classification':'synthetic','draws':n,'counts':dict(counts),'seed':seed}
def load(path):
    with open(path,encoding='utf-8',newline='') as f:
        reader=csv.DictReader(f)
        if reader.fieldnames!=['job_uid','label','tickets','state','worker']:raise ValueError('Unexpected columns')
        return [Job(r['job_uid'],r['label'],int(r['tickets']),r['state'],r['worker']) for r in reader]
def main():
    r=pathlib.Path(__file__).resolve().parents[1];out=r/'output';out.mkdir(exist_ok=True)
    jobs=load(r/'inputs'/'jobs.csv');result=run(jobs,300);stats=simulate(jobs,10000,42)
    for name,obj in [('decision.json',result),('simulation.json',stats)]:(out/name).write_text(json.dumps(obj,indent=2)+'\n')
    with (out/'counter_trace.csv').open('w',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(result['trace'][0]));w.writeheader();w.writerows(result['trace'])
    print('Selected',result['selected_job'],'| cumulative counter',result['trace'][-1]['counter_after'])
if __name__=='__main__':main()
