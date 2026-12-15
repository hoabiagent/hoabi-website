import sys,os,time,torch,numpy as np
from PIL import Image
import spandrel
torch.set_num_threads(4)
m=spandrel.ModelLoader().load_from_file(__import__('os').environ.get('ESRGAN_WEIGHTS','/tmp/esr/RealESRGAN_x4plus.pth')).eval()
src,dst=sys.argv[1],sys.argv[2]; os.makedirs(dst,exist_ok=True)
files=sys.argv[3:] or sorted(f for f in os.listdir(src) if f.endswith('.jpg'))
def up(im):
  x=torch.from_numpy(np.asarray(im,dtype=np.float32)/255).permute(2,0,1)[None]
  T=256;P=16;_,_,H,W=x.shape;out=torch.zeros(1,3,H*4,W*4)
  for y0 in range(0,H,T):
    for x0 in range(0,W,T):
      ya,xa=max(y0-P,0),max(x0-P,0);yb,xb=min(y0+T+P,H),min(x0+T+P,W)
      with torch.inference_mode(): o=m(x[:,:,ya:yb,xa:xb])
      oy,ox=(y0-ya)*4,(x0-xa)*4;h,w=min(T,H-y0)*4,min(T,W-x0)*4
      out[:,:,y0*4:y0*4+h,x0*4:x0*4+w]=o[:,:,oy:oy+h,ox:ox+w]
  return Image.fromarray((out[0].clamp(0,1).permute(1,2,0).numpy()*255).round().astype(np.uint8))
for f in files:
  t=time.time();im=Image.open(os.path.join(src,f)).convert('RGB')
  o=up(im)
  L=2400 if f=='hero.jpg' else 1600
  o.thumbnail((L,L),Image.LANCZOS)
  o.save(os.path.join(dst,f[:-4]+'.webp'),'WEBP',quality=82,method=6)
  print(f,im.size,'->',o.size,round(time.time()-t,1),'s',flush=True)
