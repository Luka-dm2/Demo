import re,sys,os,base64,hashlib
root=sys.argv[1]
EXT={'image/webp':'webp','image/png':'png','font/woff':'woff'}
written={}
def save(rel,payload):
    p=os.path.join(root,rel); os.makedirs(os.path.dirname(p),exist_ok=True)
    data=base64.b64decode(payload); h=hashlib.md5(data).hexdigest()
    if rel in written: assert written[rel]==h,rel
    else:
        open(p,'wb').write(data); written[rel]=h
for page,out,prefix in [('index.html','src','../'),('motion/index.html','src/motion','../../')]:
    s=open(os.path.join(root,page),encoding='utf-8').read()
    a=s.index('<style>'); b=s.index('</style>'); c=s.index('<script>'); d=s.rindex('</script>')
    head,css,mid,js,tail=s[:a],s[a+7:b],s[b+8:c],s[c+8:d],s[d+9:]
    assert 'data:' not in head+mid+tail
    n_img=0
    def img(m):
        global n_img
        key,mime,payload=m.group(1),m.group(2),m.group(3); rel='assets/images/%s.%s'%(key,EXT[mime]); save(rel,payload); n_img+=1
        return '%s:"%s%s"'%(key,prefix,rel)
    js=re.sub(r'([A-Za-z_$][\w$]*):"data:(image/[a-z]+);base64,([A-Za-z0-9+/=]+)"',img,js)
    n_font=0
    def font(m):
        global n_font
        w,payload=m.group(1),m.group(2); rel='assets/fonts/inter-%s.woff'%w; save(rel,payload); n_font+=1
        return 'font-weight:%s;font-style:normal;src:url(%s%s)'%(w,prefix,rel)
    css=re.sub(r'font-weight:(\d+);font-style:normal;src:url\(data:font/woff;base64,([A-Za-z0-9+/=]+)\)',font,css)
    assert 'base64,' not in js and 'base64,' not in css,(page,js.count('base64,'),css.count('base64,'))
    old='?"../":"")+"audio/"'; assert js.count(old)==1,page
    js=js.replace(old,'?"../../":"../")+"audio/"')
    os.makedirs(os.path.join(root,out),exist_ok=True)
    open(os.path.join(root,out,'app.css'),'w',encoding='utf-8').write(css)
    open(os.path.join(root,out,'app.js'),'w',encoding='utf-8').write(js)
    open(os.path.join(root,out,'index.html'),'w',encoding='utf-8').write(head+'<link rel="stylesheet" href="app.css">'+mid+'<script src="app.js"></script>'+tail)
    print(page,'->',out,'images',n_img,'fonts',n_font,'css',len(css),'js',len(js))
print(len(written),'asset files')
