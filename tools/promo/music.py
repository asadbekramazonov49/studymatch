import numpy as np,wave
sr=44100;B=0.4;L=36*B;t=np.arange(int(sr*L))/sr;out=np.zeros_like(t);rng=np.random.default_rng(1)
def add(at,dur,fn,g):
    i=int(at*sr)
    if i>=len(t):return
    u=np.arange(min(int(dur*sr),len(t)-i))/sr;out[i:i+len(u)]+=g*fn(u)
roots=[110,87.31,130.81,98]
arps=[[440,523.25,659.25,880],[349.23,440,523.25,698.46],[523.25,659.25,783.99,1046.5],[392,493.88,587.33,783.99]]
for n in range(36):
    at=n*B;c=(n//8)%4
    add(at,0.3,lambda u:np.sin(2*np.pi*(50*u+2.2*(1-np.exp(-35*u))))*np.exp(-11*u),0.9)
    if n%2: add(at,0.15,lambda u:rng.uniform(-1,1,len(u))*np.exp(-30*u),0.35)
    add(at+B/2,0.06,lambda u:np.diff(rng.uniform(-1,1,len(u)+1))*np.exp(-70*u),0.18)
    add(at+B/2,0.18,lambda u:np.sign(np.sin(2*np.pi*roots[c]*u))*np.exp(-9*u),0.16)
    for k in range(4):
        f=arps[c][(k+n)%4]
        add(at+k*B/4,0.12,lambda u:(np.sin(2*np.pi*f*u)+0.3*np.sin(4*np.pi*f*u))*np.exp(-22*u)*np.minimum(1,u*400),0.13)
for b in [4,9,14,19,24,29]:
    add(b*B-0.3,0.3,lambda u:rng.uniform(-1,1,len(u))*(u/0.3)**3,0.3)
out=np.tanh(out*1.2)*np.minimum(1,(L-t)/0.4);out*=0.85/np.abs(out).max()
with wave.open('music.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((out*32767).astype('<i2').tobytes())
