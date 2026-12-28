import numpy as np,wave
sr=44100;B=.5;L=12.0;N=int(sr*L);rng=np.random.default_rng(3)
def bus():return np.zeros((N,2))
drums,bass,keys,lead,fx=bus(),bus(),bus(),bus(),bus()
def add(b,at,x,g=1.0,pan=0.0):
    i=int(at*sr)
    if i>=N:return
    x=x[:N-i];a=(pan+1)*np.pi/4;b[i:i+len(x),0]+=x*g*np.cos(a);b[i:i+len(x),1]+=x*g*np.sin(a)
T=lambda d:np.arange(int(d*sr))/sr
def band(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);X*=1/(1+(lo/(f+1))**6)/(1+(f/hi)**6);return np.fft.irfft(X,len(x))
def kick():
    u=T(.4);return np.sin(2*np.pi*(46*u+3.2*(1-np.exp(-32*u))))*np.exp(-8*u)+band(rng.uniform(-1,1,len(u)),1500,6000)*np.exp(-300*u)*.5
def clap():
    u=T(.25);env=sum(np.exp(-70*np.maximum(0,u-d))*(u>=d) for d in (0,.012,.025))/2;env+=np.exp(-16*u)*.4
    return band(rng.uniform(-1,1,len(u)),900,5000)*env
def hat(d): u=T(.2);return band(rng.uniform(-1,1,len(u)),7000,15000)*np.exp(-d*u)
f=lambda m:440*2**((m-69)/12)
def ep(m,d):  # soft FM electric piano
    u=T(d);w=2*np.pi*f(m)*u;return np.sin(w+1.6*np.exp(-5*u)*np.sin(w))*np.exp(-2.2*u)*np.minimum(1,u*150)*np.minimum(1,(d-u)*25)
def sub(m,d):
    u=T(d);w=2*np.pi*f(m)*u;return np.tanh(1.8*np.sin(w)+.35*np.sin(2*w))*np.minimum(1,u*200)*np.minimum(1,(d-u)*40)
def pluck(m):
    u=T(.45);w=2*np.pi*f(m)*u;return (np.sin(w)+.5*np.sin(2*w)*np.exp(-9*u)+.25*np.sin(3*w)*np.exp(-16*u))*np.exp(-8*u)*np.minimum(1,u*600)
# Am9 - Fmaj7 - Cmaj9 - G6, one chord every 4 beats
CH=[[57,60,64,67,71],[53,57,60,64,69],[55,59,60,64,67],[55,59,62,64,67]];ROOT=[33,29,36,31]
hook=[(0,76),(.75,79),(1.5,81),(2,79),(2.75,76),(3.25,74)]
kicks=[]
for bar in range(6):
    t0=bar*4*B;c=bar%4
    for at,d in ((0,.7),(1.5,.45),(2.5,.6)):
        for k,m in enumerate(CH[c]): add(keys,t0+at*B+k*.008,ep(m,d),.11,(k-2)*.3)
    if bar>=1:
        for at,m,d in ((0,ROOT[c],.34),(.75,ROOT[c],.18),(1.5,ROOT[c]+12,.16),(2,ROOT[c],.34),(3,ROOT[c]+7,.18),(3.5,ROOT[c]+10,.2)): add(bass,t0+at*B,sub(m,d),.42)
        for at,m in hook:
            add(lead,t0+at*B,pluck(m+(0 if c!=3 else -2)),.17,.25 if at%1 else -.25)
for n in range(24):
    at=n*B
    if n<4: add(drums,at,kick(),1);kicks.append(at);add(drums,at,clap(),.35)
    else:
        if n%4 in (0,2): add(drums,at,kick(),.95);kicks.append(at)
        if n%4==2: add(drums,at+.75*B,kick(),.55);kicks.append(at+.75*B)
        if n%2==1: add(drums,at,clap(),.55,.05)
        for q,g in ((0,.22),(.25,.09),(.5,.3),(.78,.12)): add(drums,at+q*B,hat(60 if q!=.5 else 28),g*(.85+.3*rng.random()),.35 if q in (.25,.78) else -.2)
# risers into each section, impacts on the downbeats of them
for x in (2.0,4.0,5.5,7.0,9.5):
    u=T(.45);add(fx,x-.45,band(rng.uniform(-1,1,len(u)),1200,9000)*(u/.45)**3,.35)
    u=T(.8);add(fx,x,np.sin(2*np.pi*(38*u+1.5*(1-np.exp(-10*u))))*np.exp(-5*u),.6)
    add(fx,x,band(rng.uniform(-1,1,len(u)),3000,12000)*np.exp(-6*u),.14)
for k in range(12): add(fx,7.15+k*.098,band(rng.uniform(-1,1,int(.02*sr)),2000,8000),.5,(-1)**k*.4)   # split-flap clicks
for k,m in enumerate((76,79,83,88)): add(fx,10.4+k*.07,pluck(m),.25,(k-1.5)*.3)                      # save chime
# echo on the lead, short room on keys and claps
def echo(x,d,g,n=4):
    y=x.copy()
    for k in range(1,n+1):
        s=int(d*k*sr);y[s:]+=x[:N-s][:,::-1 if k%2 else 1]*g**k
    return y
lead=echo(lead,B*.75,.38);keys=echo(keys,.043,.35,3)
duck=np.ones(N);u=T(.3)
for k in kicks:
    i=int(k*sr);e=1-.6*np.exp(-12*u);duck[i:i+len(u)]=np.minimum(duck[i:i+len(u)],e[:N-i])
mix=drums*.8+fx*.7+(bass+keys+lead*1.1)*duck[:,None]
mix=np.tanh(mix*1.25);mix*=np.minimum(1,(L-np.arange(N)/sr)/.6)[:,None];mix*=.89/np.abs(mix).max()
with wave.open('music2.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype('<i2').tobytes())
