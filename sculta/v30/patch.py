# v30 = Torino, the ninth city; runs v29/patch.py first (which runs everything before)
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable,'-I',H+'/../v29/patch.py'],check=True)
subprocess.run([sys.executable,'-I',H+'/../torino/apply.py'],check=True)
