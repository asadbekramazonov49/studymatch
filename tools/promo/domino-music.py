# Shepard scale: every octave is stacked and windowed, so the tune climbs for ever and still ends where it began.
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000;ST=.8;NS=15;D=12.0;N=int(SR*D);rng=np.random.default_rng(3);dry=np.zeros((N,2));wet=np.zeros((N,2))
def put(b,x,t,g=1,pan=0):
    k=(np.arange(len(x))+int(round(t*SR)))%N;np.add.at(b[:,0],k,x*g*np.cos((pan+1)*np.pi/4));np.add.at(b[:,1],k,x*g*np.sin((pan+1)*np.pi/4))
tt=lambda d:np.arange(int(d*SR))/SR
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
f=lambda m:440*2**((m-69)/12)
W=lambda m,c=67,s=11:np.exp(-((m-c)/s)**2)
def marimba(fr,d=.9):t=tt(d);return (np.sin(2*np.pi*fr*t)*np.exp(-t*5.5)+.35*np.sin(2*np.pi*fr*3.93*t)*np.exp(-t*19)+.1*np.sin(2*np.pi*fr*9.5*t)*np.exp(-t*45))*np.minimum(1,t*900)
def shep(semi,t,g,pan,kind=marimba,c=67,s=11,d=.9):
    for o in range(1,9):
        m=12*o+semi%12+2
        if W(m,c,s)>.03 and f(m)<7000:put(wet,kind(f(m),d),t,g*W(m,c,s),pan);put(dry,kind(f(m),d),t,g*W(m,c,s)*.6,pan)
PEN=[0,2,4,7,9]
# 60 sixteenths = 12 full turns of the pentatonic ladder
ORD=[0,2,1,3]
for i in range(60):
    st=i//4;j=st*4+ORD[i%4];shep(PEN[j%5]+(12*(j//5)),i*.2,.30 if i%4 else .42,(-.45,.3,-.1,.5)[i%4])
# harmony turns every three steps
CH=[[0,4,7],[-3,0,4],[5,9,12],[2,5,9],[-5,-1,2]];BS=[0,-3,5,2,-5]
for k in range(5):
    t0=k*2.4;t=tt(2.9);y=0
    for c in CH[k]:
        for o in(48,60,72):
            for dt in(-.05,.06):F=f(c+2+o+dt);y=y+np.sin(2*np.pi*F*t+rng.uniform(0,6)+.6*np.sin(2*np.pi*F*t))*W(c+2+o,62,13)
    y*=np.sin(np.pi*np.clip(t/2.9,0,1))**.8;put(wet,y,t0-.1,.055,-.2)
    for q,g in((0,1),(.8,.6),(1.4,.5),(1.6,.75)):
        t=tt(.8);F=f(BS[k]+2+36);put(dry,(np.sin(2*np.pi*F*t)+.35*np.sin(4*np.pi*F*t)*np.exp(-t*6))*np.exp(-t*3.6)*np.minimum(1,t*300),t0+q,.34*g)
for st in range(NS):
    t0=st*ST # book on book: wood and cloth, then the boom of its size
    t=tt(.5);put(dry,np.sin(2*np.pi*(62*t+40*(1-np.exp(-t*30))/30))*np.exp(-t*8),t0,.80)
    t=tt(.13);n=rng.normal(0,1,len(t));put(dry,bp(n,300,1500)*np.exp(-t*48),t0,.75,.1);put(wet,bp(n,1400,5200)*np.exp(-t*60),t0,.30,-.1)
    # it slaps the water a little later; the next one rises from the lake
    t=tt(.9);n=rng.normal(0,1,len(t));put(wet,bp(n,500,5500)*np.exp(-t*7)*np.minimum(1,t*120),t0+.6,.20,.35)
    t=tt(.75);n=rng.normal(0,1,len(t));put(wet,bp(n,250,1600)*np.sin(np.pi*t/.75)**2,t0+.15,.20,-.5)
    for i in range(7):F=rng.uniform(900,2600);t=tt(.07);put(wet,np.sin(2*np.pi*(F*t+F*3*t*t))*np.exp(-t*45),t0+.55+rng.random()*.5,.05,rng.uniform(-.8,.8))
    for q,g in((.4,.24),(.2,.08),(.6,.12),(.7,.08)):t=tt(.09);put(dry,bp(rng.normal(0,1,len(t)),5000,12000)*np.exp(-t*60),t0+q,g,.3)
    t=tt(.16);put(dry,bp(rng.normal(0,1,len(t)),900,4200)*np.exp(-t*30),t0+.4,.26,-.1)
L=int(2.2*SR);ir=rng.normal(0,1,(L,2))*np.exp(-np.arange(L)/SR*2.9)[:,None];ir=sosfilt(butter(1,[240,6800],'band',fs=SR,output='sos'),ir,axis=0);I=np.zeros((N,2));I[:L]=ir
rv=np.stack([np.fft.irfft(np.fft.rfft(wet[:,c]+.2*dry[:,c])*np.fft.rfft(I[:,c]),N) for c in(0,1)],1)
y=dry+wet*.75+rv*.032;y/=np.percentile(abs(y),99.7);y=np.tanh(y*.85);y*=.80/abs(y).max();wavfile.write('d.wav',SR,(y*32767).astype(np.int16))
print('rms',[round(float(np.sqrt((y[i*SR:(i+1)*SR]**2).mean())),3) for i in range(12)],'seam',abs(y[0]-y[-1]).max().round(4))
