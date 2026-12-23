# v31 = Bari, the tenth city; runs v30/patch.py first (which runs everything before)
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable,'-I',H+'/../v30/patch.py'],check=True)
subprocess.run([sys.executable,'-I',H+'/../bari/apply.py'],check=True)
