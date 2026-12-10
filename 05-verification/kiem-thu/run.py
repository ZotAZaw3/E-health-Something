# Chạy tự động toàn bộ 63 test case trên mock: node ../../04-prototype/mock-server/server.js rồi python3 run.py
import json, http.client, sys, re
sys.path.insert(0,'.'); from cases import ALL
def sub(x, V):
    if isinstance(x, str):
        m = re.fullmatch(r'\{(\w+)\}', x)
        if m: return V[m.group(1)]
        return re.sub(r'\{(\w+)\}', lambda m: str(V[m.group(1)]), x)
    if isinstance(x, list): return [sub(i,V) for i in x]
    if isinstance(x, dict): return {k: sub(v,V) for k,v in x.items()}
    return x
fails=0
for tv, cases in ALL.items():
    V={}
    for c in cases:
        for a in c['calls']:
            conn=http.client.HTTPConnection('localhost',4010)
            h={'Content-Type':'application/json'}
            if a['tok']: h['Authorization']='Bearer '+a['tok']
            if a['key']: h['Idempotency-Key']=a['key']
            body=sub(a['body'],V); 
            data = body if isinstance(body,str) else (json.dumps(body,ensure_ascii=False).encode() if body is not None else None)
            conn.request(a['m'], sub(a['path'],V), body=data, headers=h)
            resp=conn.getresponse(); raw=resp.read().decode()
            r=json.loads(raw) if raw.strip() else None
            ok = resp.status==a['st']; bad=[]
            for ch in a['chk']:
                try:
                    if not eval(ch,{'r':r,'V':V}): bad.append(ch)
                except Exception as e: bad.append(ch+' !'+repr(e))
            if ok and not bad:
                for k,e in a['save'].items(): V[k]=eval(e,{'r':r,'V':V})
            if not ok or bad:
                fails+=1; print('FAIL',c['id'],a['m'],a['path'],resp.status,'want',a['st'],bad, raw[:300])
        print('ok' if True else '', c['id'])
print('fails',fails)
