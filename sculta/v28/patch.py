# v28 = Piazza Verdi students, Montagnola junkies and the raised park; runs v27/patch.py first (which runs everything before)
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable,'-I',H+'/../v27/patch.py'],check=True)
subprocess.run([sys.executable,'-I',H+'/../verdi/apply.py'],check=True)
