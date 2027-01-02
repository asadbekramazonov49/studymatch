# A clock, a plucked tune that hurries as the hours fly, a gulp for every swallowed thing, a quiet dawn, and a dive back to the start.
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000;D=12.0;N=int(SR*D);rng=np.random.default_rng(5);dry=np.zeros((N,2));wet=np.zeros((N,2))
def put(b,x,t,g=1,pan=0):
    k=(np.arange(len(x))+int(round(t*SR)))%N;np.add.at(b[:,0],k,x*g*np.cos((pan+1)*np.pi/4));np.add.at(b[:,1],k,x*g*np.sin((pan+1)*np.pi/4))
tt=lambda d:np.arange(int(d*SR))/SR
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
nz=lambda t:rng.normal(0,1,len(t));f=lambda m:440*2**((m-69)/12)
def pluck(m,d=.5):
    t=tt(d);F=f(m);return sum(np.sin(2*np.pi*F*k*t)*np.exp(-t*(5+3.2*k))/k**1.25 for k in range(1,8))*np.minimum(1,t*700)
def bell(m,d=1.6):
    t=tt(d);F=f(m);return (np.sin(2*np.pi*F*t+.9*np.exp(-t*6)*np.sin(2*np.pi*F*3.5*t))*np.exp(-t*3.2))*np.minimum(1,t*500)
def tick(t0,g,hi):t=tt(.05);put(dry,bp(nz(t),2600 if hi else 1700,7000 if hi else 4200)*np.exp(-t*130),t0,g,.25)
def kick(t0,g):t=tt(.4);put(dry,np.sin(2*np.pi*(50*t+55*(1-np.exp(-t*34))/34))*np.exp(-t*9),t0,g)
# A minor-ish walk, two chords a second of picture time
CH=[[57,60,64],[53,57,60],[55,59,62],[52,56,59]];PAT=[0,2,1,2,0,2,1,3]
for i in range(70):                       # sixteenths of .125 s, 0 - 8.75
    t0=i*.125;c=CH[(i//16)%4];p=PAT[i%8];n=c[p] if p<3 else c[0]+12
    dens=i%2==0 or t0>3; lift=12 if t0>5 and i%4==2 else 0
    if dens:put(wet,pluck(n+12+lift),t0,.26+.10*(i%4==0)+.012*min(t0,8),.35*(-1)**i);put(dry,pluck(n+12+lift),t0,.14,.35*(-1)**i)
    if i%4==0:put(dry,pluck(c[0]-24 if i%8==0 else c[2]-24,.45),t0,.62)
    if t0>=2 and i%4==0:kick(t0,.62)
    if t0>=3.5 and i%4==2:t=tt(.12);put(dry,bp(nz(t),1200,6500)*np.exp(-t*36),t0,.30,.1)
    if i%2==0:tick(t0,.34 if t0<2.2 else .2,i%4==0)
    elif t0>2.3:tick(t0,.13,True)
# vortex: wind whose pitch climbs, and a rising hum
t=tt(7.4);e=np.clip(t/5.5,0,1)**1.6*np.clip((7.35-t)/.25,0,1);a=nz(t);w=bp(a,180,700)*(1-t/8)+bp(a,600,2400)*(t/8);put(wet,w*e*(1+.35*np.sin(2*np.pi*(1.2*t+.16*t*t))),1.75,.42)
ph=2*np.pi*np.cumsum(55*2**(t/7.4*1.5))/SR;put(dry,(np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph))*e,1.75,.13)
# gulps, one for each thing, sized to it
for te,s in [(2.75,.4),(3,.42),(3.25,.45),(3.5,.5),(3.75,.55),(4,.55),(4.75,.5),(4.85,.52),(4.95,.54),(5.05,.56),(5.15,.58),(5.25,.6),(5.75,.75),(6.25,.8),(6.5,.75),(6.75,.85),(7,.9),(7.25,.95),(7.75,1.05),(8,1.05),(8.5,1.2),(9,1.5)]:
    d=.13+.10*s;t=tt(d);u=t/d;F=(300+620*u**2.2)/s**.8;y=np.sin(2*np.pi*np.cumsum(F)/SR)*np.sin(np.pi*np.clip(u,0,1))**.7;put(wet,y,te-.13,.42*s**.4,rng.uniform(-.2,.2));put(dry,y,te-.13,.25*s**.4)
    t=tt(.35);put(wet,bp(nz(t),400/s,3200/s)*(t/.35)**2.2,te-.42,.30*s**.5,rng.uniform(-.6,.6));t=tt(.3);put(dry,np.sin(2*np.pi*(75/s**.5)*t)*np.exp(-t*13),te,.45*s**.6)
for i in range(4): # letters S O A T snap on
    t=tt(.16);put(dry,bp(nz(t),500,3800)*np.exp(-t*55)+.6*np.sin(2*np.pi*(240+30*i)*t)*np.exp(-t*30),5.0+i*.125,.55,-.2+.15*i)
t=tt(1.8);put(dry,np.sin(2*np.pi*(38*t+40*(1-np.exp(-t*9))/9))*np.exp(-t*2.6),9.0,.85) # the board goes: silence falls
# dawn: birds and three bells
for k,(q,m) in enumerate([(9.25,76),(9.5,81),(9.75,84),(10.25,88)]):put(wet,bell(m),q,.34,(-.3,.1,.35,0)[k]);put(dry,bell(m),q,.12)
for m in(57,64,69,73):t=tt(2.2);put(wet,np.sin(2*np.pi*f(m)*t+.5*np.sin(2*np.pi*f(m)*t))*np.sin(np.pi*t/2.2)**1.2,9.1,.10)
for q in (9.35,9.5,9.95,10.1,10.2):t=tt(.11);put(wet,np.sin(2*np.pi*np.cumsum(rng.uniform(3000,3900)+900*np.sin(2*np.pi*t*rng.uniform(9,16)))/SR)*np.sin(np.pi*t/.11),q,.09,rng.uniform(-.8,.8))
# dive
t=tt(1.62);u=t/1.62;a=nz(t);put(wet,(bp(a,200,900)*(1-u)+bp(a,900,5200)*u)*u**2.4,10.38,.75);ph=2*np.pi*np.cumsum(70*2**(u*2.6))/SR;put(dry,np.sin(ph)*u**2,10.38,.30)
t=tt(.9);put(dry,np.sin(2*np.pi*(44*t+70*(1-np.exp(-t*26))/26))*np.exp(-t*5),0,.8);t=tt(.6);put(wet,bp(nz(t),500,4000)*np.exp(-t*9),0,.4)
L=int(1.8*SR);ir=rng.normal(0,1,(L,2))*np.exp(-np.arange(L)/SR*3.6)[:,None];ir=sosfilt(butter(1,[240,6800],'band',fs=SR,output='sos'),ir,axis=0);I=np.zeros((N,2));I[:L]=ir
rv=np.stack([np.fft.irfft(np.fft.rfft(wet[:,c]+.15*dry[:,c])*np.fft.rfft(I[:,c]),N) for c in(0,1)],1)
y=dry+wet*.75+rv*.028;y/=np.percentile(abs(y),99.6);y=np.tanh(y*.9);y*=.79/abs(y).max();y[-480:]*=np.linspace(1,0,480)[:,None];y[:96]*=np.linspace(0,1,96)[:,None];wavfile.write('d.wav',SR,(y*32767).astype(np.int16))
print('rms',[round(float(np.sqrt((y[i*SR:(i+1)*SR]**2).mean())),3) for i in range(12)],'seam',abs(y[0]-y[-1]).max().round(4))
