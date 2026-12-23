# v29 = Firenze, the eighth city; runs v28/patch.py first (which runs everything before)
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable,'-I',H+'/../v28/patch.py'],check=True)
subprocess.run([sys.executable,'-I',H+'/../firenze/apply.py'],check=True)
