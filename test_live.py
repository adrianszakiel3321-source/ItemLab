import unittest,live,desktop,threading,tempfile,http.client,json
from pathlib import Path
class LiveTest(unittest.TestCase):
    def test_stats(self):
        d={'activePlayer':{'riotId':'private','championStats':{'abilityPower':112.3,'attackDamage':72},'currentGold':123},'allPlayers':[{'riotId':'private','team':'BLUE','championName':'Brand','level':7,'scores':{'kills':5},'items':[{'itemID':6653}]},{'championName':'Ornn','team':'RED','items':[{'itemID':2504}]}]}
        r=live.snapshot(d)
        self.assertEqual(r[4],['Ornn',None,None,None,None])
        self.assertEqual(r[5]['foes'][0]['ids'],[2504])
        self.assertEqual(r[5]['ap'],112)
        self.assertNotIn('private',str(r))
    def test_label(self):
        self.assertEqual(live.single_label([(None,'Wrażliwość',.92)]),51)
        self.assertIsNone(live.single_label([(None,'Wrażliwość',.92),(None,'Magiczny Pocisk',.9)]))
    def test_pref(self):
        with tempfile.TemporaryDirectory() as d:
            old=desktop.pref;desktop.pref=Path(d)/'setting'
            server=desktop.server()
            threading.Thread(target=server.serve_forever,daemon=True).start()
            try:
                for n in range(18):
                    c=http.client.HTTPConnection(server.host)
                    c.request('POST','/'+desktop.session+'/pref'+str(n),headers={'X-ItemLab':'desktop','Origin':'http://'+server.host})
                    self.assertEqual(json.loads(c.getresponse().read())['pref'],n)
                    self.assertEqual(desktop.saved(),n)
                    c.close()
            finally:
                server.shutdown();server.server_close();desktop.pref=old
if __name__=='__main__':unittest.main()
