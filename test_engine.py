import unittest
from engine import *
class Checks(unittest.TestCase):
    def test_all(self):
        self.assertEqual(len(C),173)
        self.assertEqual(len(A),235)
        for c in C:
            for i in range(len(A)):
                for mode in range(3):
                    v,t,r=rate(c,i,[6653,3031,3124],[0,61],mode)
                    self.assertTrue(0<=v<=99)
    def test_tie(self):
        s=[rate('Brand',i,[6653],[],1) for i in [51,61,66]]
        self.assertEqual(len(set(x[1] for x in s)),1)
        self.assertGreater(s[1][0],s[2][0])
        self.assertGreater(rate('Brand',66,[6653],[],2)[0],rate('Brand',61,[6653],[],2)[0])
    def test_names(self):
        for i,x in enumerate(A):
            self.assertEqual(match(x[0])[0],i)
        self.assertEqual(match('Piekielny PrzewodnIk')[0],61)
        self.assertEqual(match('BrylantoWa Rekawica')[0],0)
        self.assertEqual(match('Infernai Conduit')[0],61)
    def test_offer(self):
        test=[([(x,35)]*4,t,.92) for x,t in [(20,'Vulnerability'),(50,'Piekielny Przewodnik'),(80,'Magic Missile')]]
        self.assertEqual(read_offer(test,100,100),(51,61,66))
        self.assertIsNone(read_offer(test[:2],100,100))
        self.assertIsNone(read_offer(test[:2]+[([(80,35)]*4,'Vulnerability',1)],100,100))
    def test_api(self):
        d={'activePlayer':{'riotId':'abc#foo'},'allPlayers':[{'riotId':'abc#foo','championName':'Brand','team':'ORDER','items':[{'itemID':6653}]},{'championName':'Ornn','team':'CHAOS'},{'championName':'Leona','team':'CHAOS'}]}
        self.assertEqual(context(d),('Brand',{6653},2,0))
        d['activePlayer']={}
        self.assertIsNone(context(d))
if __name__=='__main__':unittest.main()
