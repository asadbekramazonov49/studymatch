# Original music and foley for the notebook film: plucked strings, glockenspiel, sleigh bells, pen, paper.
import numpy as np
from scipy.signal import butter,sosfilt,lfilter
from scipy.io import wavfile
SR=48000;D=15;N=SR*D;rng=np.random.default_rng(3);mx=np.zeros((N,2));dryb=np.zeros((N,2))
f=lambda m:440*2**((m-69)/12)
def put(buf,x,t,g=1,pan=0):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:N-i];buf[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4);buf[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def pluck(m,d=1.6,br=.5,damp=.996):
    p=SR/f(m)-.5;n=int(p);fr=p-n;L=int(d*SR);e=np.zeros(L);b=rng.uniform(-1,1,n);b=lfilter([br],[1,-(1-br)],b);b-=np.roll(b,max(1,int(n*.18)));e[:n]=b
    a=np.zeros(n+3);a[0]=1;h=damp*.5;a[n]=-h*(1-fr);a[n+1]=-h;a[n+2]=-h*fr
    y=lfilter([1],a,e);y*=np.minimum(1,np.arange(L)[::-1]/2000);return y/(abs(y).max()+1e-9)
def glock(m,d=1.4):
    t=np.arange(int(d*SR))/SR;F=f(m);return sum(a*np.sin(2*np.pi*F*r*t)*np.exp(-t*k) for r,a,k in((1,1,3.2),(2.76,.35,8),(5.4,.16,16)))*np.minimum(1,t*2500)
def sleigh(g=1):
    t=np.arange(int(.22*SR))/SR;y=sum(np.sin(2*np.pi*F*t+rng.uniform(0,6))*rng.uniform(.4,1) for F in rng.uniform(5200,9800,14));return g*y/8*np.exp(-t*19)*np.minimum(1,t*900)
def clap():
    t=np.arange(int(.16*SR))/SR;y=bp(rng.normal(0,1,len(t)),900,3600);return y*(np.exp(-t*38)+.6*np.exp(-abs(t-.012)*300))
def thump(F=62):
    t=np.arange(int(.35*SR))/SR;return np.sin(2*np.pi*(F*t+18*(1-np.exp(-t*30))/30))*np.exp(-t*11)
def strum(ch,t,g,up=False,d=1.3):
    for k,m in enumerate(ch[::-1] if up else ch):put(mx,pluck(m,d,.55,.994),t+k*.011+rng.normal(0,.002),g,(k-2)*.13)
# 0-2 s: lazy, going nowhere
for t,m in[(0,57),(.5,64),(1,60),(1.5,64)]:put(mx,pluck(m,.7,.35,.985),t,.34,-.1)
for t,m in[(0,72),(.75,71),(1,69)]:put(mx,pluck(m,.8,.4,.988),t,.26,.2)
# the mark "2": two sinking low notes
put(mx,pluck(45,1,.5),3.42,.5);put(mx,pluck(39,1.2,.5),3.62,.55);put(mx,thump(70),3.62,.5)
# 5 s on: the new page
CH=[[48,55,60,64,67],[43,55,59,62,67],[45,57,60,64,69],[41,53,60,65,69],[43,55,59,62,67]]
for b,c in enumerate(CH):
    T=5+b*2
    for q in range(8):
        t=T+q*.25+(.025 if q%2 else 0)
        if t>=13.95:break
        strum(c[1:],t,(.17 if q%2 else .24)*(1.1 if b>1 else .85),q%2==1,.8)
        if b>=1:put(mx,sleigh(),t,.16 if q%2 else .24,.35)
    for q in(0,1):
        if T+q<14:put(mx,pluck(c[0],1.1,.4),T+q,.5);put(mx,thump(),T+q,.42)
        if b>=2 and T+q+.5<14:put(mx,clap(),T+q+.5,.3,-.2)
mel=[(5,72),(5.5,76),(6,79),(6.5,76),(7,74),(7.25,76),(7.5,74),(8,71),(8.65,79),(9,81),(9.5,79),(9.75,76),(10,72),(10.5,76),(11,77),(11.25,79),(11.5,81),(12,84),(12.5,81),(13,79),(13.25,81),(13.5,83),(14,84)]
for t,m in mel:put(mx,glock(m+12),t,.13,.15);put(mx,pluck(m,.9,.6),t,.22,-.15)
strum([48,55,60,64,67,72],14,.34,d=1)
# room
ir=rng.normal(0,1,(int(.9*SR),2))*np.exp(-np.arange(int(.9*SR))/SR*7)[:,None];ir=sosfilt(butter(1,[250,6000],'band',fs=SR,output='sos'),ir,axis=0);n2=2**21
wet=np.stack([np.fft.irfft(np.fft.rfft(mx[:,c],n2)*np.fft.rfft(ir[:,c],n2))[:N] for c in(0,1)],1);mx=mx+wet*.035
# pens on paper, following the picture
def scratch(a,b,g,rate=11,lo=1700,hi=7000):
    a0=max(a,0);L=int((b-a0)*SR);t=np.arange(L)/SR;y=bp(rng.normal(0,1,L),lo,hi)+.5*bp(rng.normal(0,1,L),500,1300);k=np.interp(t,np.arange(0,b-a0+.2,1/rate/2),rng.uniform(.15,1,len(np.arange(0,b-a0+.2,1/rate/2))));e=k**1.4*np.minimum(1,np.minimum(t*150,(b-a0-t)*120).clip(0));put(dryb,y*e,a0,g,.05);put(dryb,thump(150)[:4000],a0,g*.35)
for a,b in[(-.35,.85),(.95,1.75)]:scratch(a,b,.30)
for i in range(15):scratch(2+i*.0567,2+(i+1)*.0567,.75,9,1200,6000)
for a,b,g in[(3,3.4,.55),(3.42,3.7,.7),(5,6.1,.3),(6.25,7.35,.22),(7.9,8.3,.45),(8.32,8.65,.55),(8.7,9.35,.3),(9.6,10.7,.3),(10.75,11,.25),(11,11.8,.17),(11.85,12.25,.17),(12.3,13,.16)]:scratch(a,b,g,13)
t=np.arange(int(1.0*SR))/SR;pg=rng.normal(0,1,len(t));pg=bp(pg,700,3000)*np.exp(-((t-.3)/.17)**2)+1.2*bp(pg,2500,9000)*np.exp(-((t-.55)/.15)**2);cr=(rng.random(len(t))<.0009)*rng.uniform(.5,3,len(t));pg+=bp(cr,1500,8000)*6*np.exp(-((t-.5)/.3)**2);put(dryb,pg,4,.75);put(dryb,thump(90),4.9,.6)
t=np.arange(int(.8*SR))/SR;put(dryb,sosfilt(butter(2,300,fs=SR,output='sos'),rng.normal(0,1,len(t)))*np.sin(np.pi*t/.8)*(1+.5*np.sin(t*40)),12.55,.5,-.4)
for i in range(4):
    t=np.arange(int(.25*SR))/SR;put(dryb,bp(rng.normal(0,1,len(t)),3000,9000)*np.exp(-t*22),12.75+i*.17,.22,(-1)**i*.5)
y=mx+dryb*.55;y=np.tanh(y*1.25);y*=.89/abs(y).max();y[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR))[:,None]
wavfile.write('ny.wav',SR,(y*32767).astype(np.int16));print('rms',[round(float(np.sqrt((y[int(a*SR):int((a+1)*SR)]**2).mean())),3) for a in range(D)])
