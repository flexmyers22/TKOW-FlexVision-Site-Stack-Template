import unittest
from os_demo import schedule,attachment_metadata,switch_event,virtual_events
import hashlib
class Tests(unittest.TestCase):
    def test_accounting(self):
        trace,m=schedule([("A",0,200,0,0),("B",3,100,5,3),("C",15,7,0,0)])
        self.assertEqual(sum(t["event"]=="CPU" for t in trace),307)
        for x in m: self.assertEqual(x["turnaround"], x["cpu_ticks"]+x["blocked_ticks"]+x["ready_wait"])
        self.assertTrue(any(t["event"]=="BOOST" for t in trace))
    def test_priority(self):
        trace,_=schedule([("A",0,50,0,0),("B",15,1,0,0)])
        self.assertEqual(next(x["tick"] for x in trace if x["job"]=="B"),15)
    def test_attachment(self):
        m=attachment_metadata("scan.jpeg.00001",b"\xff\x00")
        self.assertEqual(m["sequence"],"00001");self.assertEqual(m["declared_suffix"],".jpeg")
        self.assertEqual(m["sha256"],hashlib.sha256(b"\xff\x00").hexdigest())
        self.assertEqual(m["type_validation"],"pending_decoder")
        with self.assertRaises(ValueError):attachment_metadata("../scan.jpg",b"x")
    def test_switch(self):
        e={"event_id":"a","channel":"SIM-SWITCH","previous":0,"observed":1,"sequence":0,"boot_id":"b","execution_mode":"simulation_only"}
        r=virtual_events([e,e]);self.assertEqual(len(r),1)
        self.assertEqual(r[0]["virtual_valve"],"open")
        self.assertIsNone(r[0]["pump_outlet_pressure"]["value"])
        self.assertFalse(r[0]["physical_authority"])
        with self.assertRaises(ValueError):switch_event(dict(e,execution_mode="physical"))
    def test_invalid(self):
        with self.assertRaises(ValueError):schedule([("A",0,0,0,0)])
if __name__=="__main__":unittest.main()
