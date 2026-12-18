"""ItemLab 0.3.1. Run only with a verified 64-bit Python interpreter."""
import sys
import os
import subprocess
from pathlib import Path

def compatible(version, bits):
    return (3,10) <= version[:2] <= (3,13) and bits == 64

def main():
    if not compatible(sys.version_info, 64 if sys.maxsize>2**32 else 32):
        return 2
    import venv,ensurepip
    if sys.argv[1:] == ['--probe']:
        print('ITEMLAB_READY')
        return 0
    home=Path(__file__).resolve().parent
    os.chdir(home)
    print('Python',sys.version.split()[0],sys.executable,flush=True)
    python=home/'.venv'/'Scripts'/'python.exe'
    print('Tworzenie lokalnego srodowiska .venv...',flush=True)
    subprocess.run([sys.executable,'-I','-m','venv','.venv'],check=True)
    if not python.is_file() or not python.with_name('pythonw.exe').is_file():
        raise RuntimeError('Brak plikow .venv/Scripts/python.exe lub pythonw.exe')
    print('Instalacja bibliotek OCR z PyPI...',flush=True)
    subprocess.run([str(python),'-I','-m','pip','install','--only-binary=:all:','-r','requirements.txt'],check=True)
    print('Test silnika OCR...',flush=True)
    subprocess.run([str(python),'-I','-c','from rapidocr_onnxruntime import RapidOCR; from PIL import ImageGrab; RapidOCR(intra_op_num_threads=2,inter_op_num_threads=1)'],check=True)
    return 0

if __name__=='__main__':
    try:sys.exit(main())
    except (OSError,subprocess.CalledProcessError,RuntimeError) as err:
        print('Blad instalacji:',err,file=sys.stderr)
        sys.exit(1)
