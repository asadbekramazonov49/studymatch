# the calm opening runs three times faster: frames 12-56 keep every third; the tune loses one whole bar (.5-1.5 s)
import os,shutil,numpy as np
from scipy.io import wavfile
shutil.rmtree('fc',ignore_errors=True);os.mkdir('fc')
L=list(range(12))+list(range(12,57,3))+list(range(57,360))
for i,n in enumerate(L):os.symlink(f'../fr/{n:04d}.jpg',f'fc/{i:04d}.jpg')
sr,y=wavfile.read('d.wav');y=y.astype(float);a,b,x=int(.49*sr),int(1.49*sr),480;r=np.linspace(0,1,x)[:,None]
z=np.concatenate([y[:a],y[a:a+x]*(1-r)+y[b:b+x]*r,y[b+x:]]);wavfile.write('c.wav',sr,z.astype(np.int16));print(len(L),len(z)/sr)
