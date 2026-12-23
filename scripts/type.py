import subprocess,sys
rows=[("qwertyuiop",0,1824),("asdfghjkl",.5,1965),(" zxcvbnm",.5,2109)]
c=[]
for ch in sys.argv[1]:
    if ch==" ": c.append("input tap 590 2249"); continue
    for r,o,y in rows:
        if ch in r: c.append(f"input tap {int((r.index(ch)+o+.5)*108)} {y}")
subprocess.run([sys.argv[2],"shell",";".join(c)])
