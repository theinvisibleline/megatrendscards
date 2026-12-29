"""Une el texto del MTC Player con cada audio y escribe site/audio/tiempos.json.
Entrada: lineas.json (texto por carta, de lsnLines) y mtNN_xx.json (palabras con su segundo, de una transcripción).
Al reemplazar un MP3 hay que volver a transcribirlo y ejecutar esto."""
import json,re,os,sys,unicodedata,difflib
from num2words import num2words
A='/home/claude/asr/';L=json.load(open(A+'lineas.json'))
def nz(w):
    w=unicodedata.normalize('NFD',w.lower());w=''.join(c for c in w if unicodedata.category(c)!='Mn');return re.sub(r'[^\w%]','',w)
def exp(w,lang):
    """palabra de pantalla -> lista de fichas normalizadas"""
    out=[]
    for t in re.findall(r'\d[\d.,\u202f]*\d|\d+|[^\W\d_]+|%',w):
        if t[0].isdigit():
            x=t.replace('\u202f','')
            try:
                if lang=='es':x=x.replace('.','').replace(',','.')
                else:x=x.replace(',','')
                n=float(x)if '.' in x else int(x)
                t=num2words(n,lang=lang);out+= [nz(k) for k in re.split(r'[\s-]+',t)]
            except Exception:out.append(nz(t))
        elif t=='%':out+=['por','ciento'] if lang=='es' else ['percent']
        else:out.append(nz(t))
    return [o for o in out if o]
R={'es':{},'en':{}};rep=[]
for lang in('es','en'):
    for i in range(1,31):
        k=f'MT{i:02d}';f=f'{A}mt{i:02d}_{lang}.json'
        if not os.path.exists(f):continue
        d=json.load(open(f));ws=[w for l in L[lang][k] for w in l.split()]
        S=[(t,g) for g,w in enumerate(ws) for t in exp(w,lang)]
        H=[(t,tm) for w,tm in d['w'] for t in exp(w,lang)]
        sm=difflib.SequenceMatcher(None,[x[0] for x in S],[x[0] for x in H],autojunk=False)
        P=[];hit=set()
        for a,b,n in sm.get_matching_blocks():
            if n==0 or(n==1 and len(S[a][0])<6):continue
            for j in range(n):
                g,t=S[a+j][1],H[b+j][1];hit.add(g)
                if not P or(g>P[-1][0] and t>P[-1][1]):P.append((g,t))
        heard=sum(n for _,_,n in sm.get_matching_blocks())/max(1,len(H))
        # simplificar: conservar marcas hasta error de 0,2 s
        def rdp(q):
            if len(q)<3:return q
            (x0,y0),(x1,y1)=q[0],q[-1];m,c=0,0
            for z in range(1,len(q)-1):
                e=abs(q[z][1]-(y0+(y1-y0)*(q[z][0]-x0)/(x1-x0)))
                if e>m:m,c=e,z
            return q if False else (rdp(q[:c+1])[:-1]+rdp(q[c:]) if m>.2 else [q[0],q[-1]])
        sys.setrecursionlimit(9999)
        lg,lt=P[-1];rate=.36
        Q=rdp(P)+[(len(ws),round(min(d['dur'],lt+(len(ws)-lg)*rate),2))]
        if Q[0][0]>0:Q=[(0,round(max(0,Q[0][1]-Q[0][0]*rate),2))]+Q
        R[lang][k]=[round(d['dur'],1),[round(v,1) if q%2 else v for z in Q for q,v in enumerate(z)]]
        gaps=sorted(((Q[z+1][0]-Q[z][0]) for z in range(len(Q)-1)),reverse=True)[:1]
        # huecos: mayor tramo de palabras de pantalla sin coincidencia
        mg=cur=0;gx=0
        for g in range(len(ws)):
            cur=0 if g in hit else cur+1
            if cur>mg:mg,gx=cur,g
        rep.append((k+'_'+lang,round(100*len(hit)/len(ws)),round(100*heard),len(Q),mg,' '.join(ws[max(0,gx-mg+1):gx+1])[:110]))
json.dump(R,open('/home/claude/mtc/audio/tiempos.json','w'),separators=(',',':'))
for x in rep:print(*x)
print(os.path.getsize('/home/claude/mtc/audio/tiempos.json'))
