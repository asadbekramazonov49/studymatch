# Original score: one doyra pulse all the way, a new plucked voice and scale behind every gate. Loops without a seam.
import numpy as np
from scipy.signal import butter,sosfilt,lfilter
from scipy.io import wavfile
SR=48000;T=2.0;D=12.0;N=int(SR*D);OFF=.8/1.2;rng=np.random.default_rng(8);dry=np.zeros((N,2));wet=np.zeros((N,2))
f=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1,pan=0):
    i=int(round((t-OFF)*SR));k=(np.arange(len(x))+i)%N;np.add.at(b[:,0],k,x*g*np.cos((pan+1)*np.pi/4));np.add.at(b[:,1],k,x*g*np.sin((pan+1)*np.pi/4))
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def pluck(m,d=1.2,br=.6,damp=.995,pos=.15,body=None):
    p=SR/f(m)-.5;n=int(p);fr=p-n;L=int(d*SR);e=np.zeros(L);b=lfilter([br],[1,-(1-br)],rng.uniform(-1,1,n));b-=np.roll(b,max(1,int(n*pos)));e[:n]=b;a=np.zeros(n+3);a[0]=1;h=damp*.5;a[n]=-h*(1-fr);a[n+1]=-h;a[n+2]=-h*fr;y=lfilter([1],a,e)
    if body:y=y+.8*bp(y,*body)
    y*=np.minimum(1,np.arange(L)[::-1]/2500);return y/(abs(y).max()+1e-9)
def tt(d):return np.arange(int(d*SR))/SR
def dum(F=72):t=tt(.5);return np.sin(2*np.pi*(F*t+28*(1-np.exp(-t*32))/32))*np.exp(-t*7.5)+.25*bp(rng.normal(0,1,len(t)),200,900)*np.exp(-t*60)
def tak():t=tt(.2);return bp(rng.normal(0,1,len(t)),900,4500)*np.exp(-t*42)+.5*np.sin(2*np.pi*410*t)*np.exp(-t*34)
def jing():t=tt(.25);return sum(np.sin(2*np.pi*F*t+rng.uniform(0,6)) for F in rng.uniform(5600,11000,12))/9*np.exp(-t*20)
def bell(m,d=2.2):t=tt(d);return sum(a*np.sin(2*np.pi*f(m)*r*t)*np.exp(-t*k) for r,a,k in((1,1,2),(2.76,.4,5),(5.4,.15,11)))
def pad(ms,d):
    t=tt(d);y=0
    for m in ms:
        for c in(-.06,.05):y=y+lfilter([.08],[1,-.92],2*((f(m+c)*t+rng.random())%1)-1)
    return y/len(ms)*np.sin(np.pi*np.clip(t/d,0,1))**.7
B=T/8 # eighth note
# same melodic shape, retuned: hijaz, hungarian minor, pentatonics, in-scale, dorian, home
SC=[dict(r=62,s=[0,1,4,5,7,8,10,12,13],br=.75,pos=.1,damp=.992,body=(500,1200)),   # dutar
    dict(r=62,s=[0,1,4,5,7,8,11,12,13],br=.95,pos=.06,damp=.990,body=(900,2500)),  # baglama
    dict(r=62,s=[0,2,3,6,7,8,11,12,14],br=.99,pos=.3,damp=.9965,body=None),       # cimbalom
    dict(r=60,s=[0,2,5,7,9,12,14,17,19],br=.5,pos=.22,damp=.995,body=(300,800)),  # gayageum
    dict(r=62,s=[0,1,5,7,8,12,13,17,19],br=.85,pos=.12,damp=.9945,body=(700,1800)),# koto
    dict(r=62,s=[0,2,3,5,7,9,10,12,14],br=.4,pos=.25,damp=.996,body=(200,600))]   # lute
MEL=[(0,4),(1,5),(1.5,4),(2,3),(3,2),(3.5,3),(4,4),(5,7),(5.5,6),(6,5),(6.5,4),(7,7)]
BASS=[38,38,43,41,38,45]
for w in range(6):
    S=SC[w];t0=w*T;kw=dict(br=S['br'],damp=S['damp'],pos=S['pos'],body=S['body'])
    for q,d in MEL:
        m=S['r']+S['s'][d];g=.34
        put(dry,pluck(m,1.3,**kw),t0+q*B,g,.12);put(wet,pluck(m,1.3,**kw),t0+q*B,g*.8,-.3)
        if w in(1,2):
            for k in(.25,):put(dry,pluck(m,.4,**kw),t0+(q+k)*B,g*.45,.3) # tremolo colour
        if w==4:put(dry,pluck(m+12,.9,**kw),t0+q*B+.012,g*.3,-.4)
        if w==5 and q%1==0:put(wet,bell(m+12,1.4),t0+q*B,.07,.4)
        if w==2 and q%2==0:put(wet,bell(m+24,1),t0+q*B,.05,-.4)
    for q in(0,3,4,6.5):put(dry,pluck(BASS[w],1,.35,.996),t0+q*B,.62)
    put(wet,pad([BASS[w]+12,BASS[w]+19,BASS[w]+24+(4 if w in(3,) else 3 if w in(2,5) else 7)],T+.5),t0-.1,.5)
    for q,k in((0,'d'),(1,'t'),(1.5,'t'),(2,'d'),(3,'t'),(4,'d'),(4.5,'d'),(5,'t'),(6,'d'),(6.5,'t'),(7,'t'),(7.25,'t'),(7.5,'t'),(7.75,'t')):put(dry,dum() if k=='d' else tak(),t0+q*B,.62 if k=='d' else .26,-.12 if k=='d' else .2)
    for q in range(16):put(dry,jing(),t0+q*B/2,.10 if q%2 else .16,.4)
    # the rush through the gate, then the drop into the next world
    L=1.05;t=tt(L);n=rng.normal(0,1,len(t));y=np.zeros(len(t))
    for i,(a,b) in enumerate(((300,900),(900,2200),(2200,6000))):y+=bp(n,a,b)*np.exp(-((t/L-(.62+.17*i))/.24)**2)
    y*=np.minimum(1,(L-t)*40);put(wet,y,t0+T-L,.34,(-1)**w*.4);put(dry,y,t0+T-L,.34,-(-1)**w*.4)
    t=tt(1.3);boom=np.sin(2*np.pi*(44*t+34*(1-np.exp(-t*14))/14))*np.exp(-t*3.6);put(dry,boom,t0,.85);t=tt(.7);put(wet,bp(rng.normal(0,1,len(t)),1500,9000)*np.exp(-t*7),t0,.13)
# little sounds of each place
for i in range(10):t=tt(.06);put(wet,bp(rng.normal(0,1,len(t)),500,2500)*np.exp(-t*50),.3+i*.09,.35,-.6+i*.12)       # wings
for q in(.5,1.5):t=tt(.8);put(wet,bp(rng.normal(0,1,len(t)),120,900)*np.sin(np.pi*t/.8)**.6,T+q,.4,.5*(-1)**int(q)) # balloon burners
for q,m in((.0,74),(.6,69),(1.2,65),(1.8,69)):put(wet,bell(m,2),2*T+q,.10,.5)                                    # church bells
for q in(.1,.9,1.7):t=tt(.9);put(wet,np.sin(2*np.pi*(880*t+3*np.sin(2*np.pi*5*t)))*np.exp(-t*4),3*T+q,.05,-.5)       # wind chime
put(wet,bell(50,3),4*T,.22)                                                                                      # temple bell
for i in range(12):t=tt(.05);put(wet,bp(rng.normal(0,1,len(t)),1500,6000)*np.exp(-t*70),5*T+.2+i*.17,.3,(-1)**i*.5)  # pages
ir=rng.normal(0,1,(int(1.6*SR),2))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)[:,None];ir=sosfilt(butter(1,[220,6500],'band',fs=SR,output='sos'),ir,axis=0);I=np.zeros((N,2));I[:len(ir)]=ir
rv=np.stack([np.fft.irfft(np.fft.rfft(wet[:,c]+.35*dry[:,c])*np.fft.rfft(I[:,c]),N) for c in(0,1)],1)
y=dry+wet*.8+rv*.045;y=np.tanh(y*.95);y*=.9/abs(y).max();wavfile.write('g3.wav',SR,(y*32767).astype(np.int16));print('rms',[round(float(np.sqrt((y[int(a*T*SR/2):int((a+1)*T*SR/2)]**2).mean())),3) for a in range(12)])
