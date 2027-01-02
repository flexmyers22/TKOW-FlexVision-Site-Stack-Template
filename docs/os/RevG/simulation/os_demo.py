"""Deterministic offline reference; no network, shell, device or production connection."""
import csv, hashlib, json, argparse, collections
from pathlib import Path

QUANTA = {2: 10, 1: 20, 0: 40}

def schedule(specs, boost=100):
    """Single CPU tick simulation, cumulative per-level service, I/O blocking."""
    if not isinstance(boost, int) or boost < 1 or not specs or len(specs)>100:
        raise ValueError("bounded queue configuration required")
    jobs = {}
    for id_, arrival, cpu, io_every, io_ticks in specs:
        if (id_ in jobs or not isinstance(id_, str) or not id_ or
            any(type(v) is not int for v in (arrival,cpu,io_every,io_ticks)) or
            not 0 <= arrival <= 10000 or not 1 <= cpu <= 10000 or
            not 0 <= io_every <= 10000 or not 0 <= io_ticks <= 10000):
            raise ValueError("invalid job")
        jobs[id_] = dict(id=id_, arrival=arrival, cpu=cpu, remaining=cpu, level=2,
                         allot=0, first=None, finish=None, ready_wait=0,
                         io_every=io_every, io_ticks=io_ticks, wake=None, used=0, blocked=0)
    queues={q:collections.deque() for q in QUANTA}; trace=[]; t=0
    while any(j["finish"] is None for j in jobs.values()):
        if t >= 100000: raise RuntimeError("simulation time bound exceeded")
        if t and t % boost == 0:
            # Existing ready order: high before low, preserving within-queue FIFO.
            ready=[id_ for q in (2,1,0) for id_ in queues[q]]
            for q in queues: queues[q].clear()
            for j in jobs.values():
                if j["finish"] is None and j["arrival"] < t:
                    j["level"]=2; j["allot"]=0
            queues[2].extend(ready)
            trace.append(dict(tick=t,event="BOOST",job="",queue="Q2"))
        for j in jobs.values():
            if j["arrival"] == t or j["wake"] == t:
                j["wake"]=None; queues[j["level"]].append(j["id"])
        q=next((q for q in (2,1,0) if queues[q]),None)
        if q is None: t+=1; continue
        id_=queues[q][0]; j=jobs[id_]
        for queue in queues.values():
            for other in queue:
                if other != id_: jobs[other]["ready_wait"] += 1
        if j["first"] is None: j["first"]=t
        j["remaining"]-=1; j["used"]+=1; j["allot"]+=1
        trace.append(dict(tick=t,event="CPU",job=id_,queue=f"Q{q}"))
        if not j["remaining"]:
            queues[q].popleft(); j["finish"]=t+1
        else:
            demote=j["allot"]>=QUANTA[q]
            if demote: j["level"]=max(q-1,0); j["allot"]=0
            block=bool(j["io_every"] and j["io_ticks"] and j["used"]%j["io_every"]==0)
            if demote or block:
                queues[q].popleft()
                if block:
                    j["wake"]=t+1+j["io_ticks"]; j["blocked"]+=j["io_ticks"]
                else: queues[j["level"]].append(id_)
        t+=1
    metrics=[dict(job=j["id"],arrival=j["arrival"],cpu_ticks=j["cpu"],
                 response=j["first"]-j["arrival"],turnaround=j["finish"]-j["arrival"],
                 ready_wait=j["ready_wait"],blocked_ticks=j["blocked"]) for j in jobs.values()]
    return trace, metrics

def attachment_metadata(name, payload):
    if not isinstance(name,str) or not name or "/" in name or "\\" in name or name in (".",".."):
        raise ValueError("basename required")
    if not isinstance(payload,bytes) or len(payload)>1024*1024: raise ValueError("bytes limit")
    parts=name.split(".")
    numbered=len(parts)>=3 and parts[-1].isascii() and parts[-1].isdigit()
    return {"schema":"FV-ATTACHMENT-1","original_name":name,"bytes":len(payload),
            "sha256":hashlib.sha256(payload).hexdigest(),"declared_suffix":"."+parts[-2].lower() if numbered else Path(name).suffix.lower(),
            "sequence":parts[-1] if numbered else None,
            "type_validation":"pending_decoder","classification":"synthetic",
            "physical_authority":False}

def switch_event(event):
    required={"event_id","channel","previous","observed","sequence","boot_id","execution_mode"}
    if type(event) is not dict or set(event)!=required or event["execution_mode"]!="simulation_only":
        raise ValueError("simulation-only exact fields")
    if any(type(event[k]) is not int or event[k] not in (0,1) for k in ("previous","observed")):
        raise ValueError("binary state required")
    if type(event["sequence"]) is not int or event["sequence"]<0 or event["channel"]!="SIM-SWITCH":
        raise ValueError("invalid switch")
    if any(not isinstance(event[k],str) or not 1<=len(event[k])<=100 for k in ("event_id","boot_id")):
        raise ValueError("invalid identity")
    return {"schema":"FV-SIM-EVENT-1","source_event":event,"physical_authority":False,
            "virtual_valve":"open" if event["observed"] else "closed",
            "pump_outlet_pressure":{"value":None,"unit":None,"status":"unknown_not_measured"},
            "virtual_hvac_indicator":"on" if event["observed"] else "off",
            "screen_notification":{"text":"Simulated switch state: "+str(event["observed"]),"display_ms":3000,
                                   "status":"virtual_preview_only"}}

def virtual_events(events):
    seen={}; out=[]
    for event in events:
        result=switch_event(event); key=(event["channel"],event["boot_id"],event["sequence"])
        if key in seen:
            if seen[key]!=event: raise ValueError("conflicting duplicate")
            continue
        seen[key]=event.copy(); out.append(result)
    return out

def write_json(p,obj):
    p.write_text(json.dumps(obj,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")

def write_csv(p, rows):
    with p.open("w",newline="",encoding="utf-8-sig") as f:
        w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)

def main():
    parser=argparse.ArgumentParser();parser.add_argument("--out",default="runs/demo");args=parser.parse_args()
    p=Path(args.out)
    p.mkdir(parents=True,exist_ok=False)
    trace,metrics=schedule([("capture-index",0,45,5,3),("report-build",0,180,0,0),("chat-draft",15,16,0,0)])
    write_csv(p/"queue_timeline.csv",trace);write_csv(p/"metrics.csv",metrics)
    points=[{"tick":i*10,"x_grid":x,"y_grid":y,"actor":"FV-DEMO-CHARACTER","mode":"simulation_only"} for i,(x,y) in enumerate([(0,0),(1,0),(2,0),(2,1),(2,2)])]
    write_json(p/"movement.json",points);write_csv(p/"movement.csv",points)
    data=b"FLEX-VISION SYNTHETIC BINARY FIXTURE\x00\x01\xff"
    (p/"fixture.jpeg.00001").write_bytes(data)
    write_json(p/"attachment.jdm",attachment_metadata("fixture.jpeg.00001",data))
    event={"event_id":"SIM-1","channel":"SIM-SWITCH","previous":0,"observed":1,"sequence":1,"boot_id":"SIM-BOOT","execution_mode":"simulation_only"}
    write_json(p/"switch_events.json",virtual_events([event,event,dict(event,event_id="SIM-2",sequence=2,previous=1,observed=0)]))
    write_json(p/"result.fv",{"schema":"FV-RECEIPT-1","mode":"simulation_only","status":"local_demo_completed","physical_authority":False,"provider_inference":False})
    manifest={f.name:hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted(p.iterdir())}
    write_json(p/"manifest.json",manifest)
    print("Synthetic demo complete:",p)
if __name__=="__main__": main()
