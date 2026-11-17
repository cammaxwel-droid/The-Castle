import sys,pathlib
sys.path.insert(0,r'C:\Users\cam2t\Documents\MATRIX\.image_tools')
from rembg import remove,new_session
from PIL import Image
src=pathlib.Path(r'C:\Users\cam2t\OneDrive\Pictures\Reference Images\CLOTHING AND ACCESSSORIES\z.edit\golf_le_fleur_leopard_tan.jpg')
outdir=pathlib.Path(r'C:\Users\cam2t\.codex\visualizations\2026\09\27\01a0e28c-408c-7c21-b050-f8a6c4720739')
s=new_session('u2net')
for name,kwargs in [('default',{}),('post',{'post_process_mask':True}),('matte',{'alpha_matting':True,'alpha_matting_foreground_threshold':240,'alpha_matting_background_threshold':10,'alpha_matting_erode_size':5}),('mattepost',{'alpha_matting':True,'alpha_matting_foreground_threshold':240,'alpha_matting_background_threshold':10,'alpha_matting_erode_size':5,'post_process_mask':True})]:
 data=remove(src.read_bytes(),session=s,**kwargs); (outdir/(name+'_option.png')).write_bytes(data); print(name,len(data),flush=True)
