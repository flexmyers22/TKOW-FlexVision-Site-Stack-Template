import unittest, pathlib, sys, dataclasses
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parents[1]/'src'))
from scheduler import *
class Tests(unittest.TestCase):
 def setUp(self):self.jobs=load(pathlib.Path(__file__).resolve().parents[1]/'inputs'/'jobs.csv')
 def test_all_draws(self):
    counts=Counter(run(self.jobs,x)['selected_job'] for x in range(400))
    self.assertEqual(counts,{'A':100,'B':50,'C':250})
 def test_boundary(self):
    for x,j in [(0,'A'),(99,'A'),(100,'B'),(149,'B'),(150,'C'),(300,'C'),(399,'C')]:self.assertEqual(run(self.jobs,x)['selected_job'],j)
 def test_trace(self):
    r=run(self.jobs,300);self.assertEqual([x['counter_after'] for x in r['trace']],[100,150,400]);self.assertFalse(r['dispatch_authorized'])
 def test_invalid_draw(self):
    for x in [-1,400,2.0,True]:
        with self.assertRaises(ValueError):run(self.jobs,x)
 def test_idle(self):
    self.assertEqual(run([])['status'],'idle')
    self.assertEqual(run([dataclasses.replace(j,state='blocked') for j in self.jobs])['status'],'idle')
 def test_blocked_zero(self):
    js=[dataclasses.replace(self.jobs[0],state='blocked'),dataclasses.replace(self.jobs[1],tickets=0),self.jobs[2]]
    r=run(js,0);self.assertEqual(r['selected_job'],'C');self.assertEqual(r['total_tickets'],250)
 def test_bad_weight(self):
    for n in [-1,True,1.2,MAX_TOTAL+1]:
        with self.assertRaises(ValueError):build([dataclasses.replace(self.jobs[0],tickets=n)])
 def test_duplicate(self):
    with self.assertRaises(ValueError):build([self.jobs[0],self.jobs[0]])
 def test_unknown_worker(self):
    with self.assertRaises(ValueError):build([dataclasses.replace(self.jobs[0],worker='execute_device')])
 def test_overflow(self):
    with self.assertRaises(ValueError):build([dataclasses.replace(self.jobs[0],tickets=MAX_TOTAL),self.jobs[1]])
 def test_seed(self):
    a=simulate(self.jobs,10000,42);self.assertEqual(a,simulate(self.jobs,10000,42));self.assertEqual(sum(a['counts'].values()),10000)
if __name__=='__main__':unittest.main()
