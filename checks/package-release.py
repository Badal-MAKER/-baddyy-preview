from argparse import ArgumentParser
from hashlib import sha256
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile
import json


def git(*arguments):
    return run(['git', *arguments], check=True, capture_output=True).stdout


def digest(path):
    from hashlib import file_digest
    with path.open('rb') as stream:
        return file_digest(stream, 'sha256').hexdigest()


parser = ArgumentParser(description='Package tracked Baddyy files and a built offline constructor')
parser.add_argument('--commit', default='HEAD')
parser.add_argument('--output', type=Path, required=True)
parser.add_argument('--offline', type=Path, default=Path('offline/Baddyy-Constructor.html'))
args = parser.parse_args()
commit = git('rev-parse', '--verify', args.commit + '^{commit}').decode().strip()
output = args.output.resolve()
offline = args.offline.resolve()
entry = 'offline/Baddyy-Constructor.html'

with TemporaryDirectory(prefix='baddyy-release-', dir=output.parent) as temporary:
    stage = Path(temporary) / output.name
    run(['git', 'archive', '--format=zip', '--output='+str(stage), commit], check=True)
    with ZipFile(stage, 'a', compression=ZIP_DEFLATED, compresslevel=9) as package:
        if entry in package.namelist():
            raise ValueError('Offline entry already exists in the committed source')
        package.write(offline, entry)
    with ZipFile(stage) as package:
        names = package.namelist()
        if len(names) != len(set(names)) or package.testzip() is not None:
            raise ValueError('ZIP verification failed')
        expected = set(git('ls-tree', '-r', '--name-only', '-z', commit).decode().rstrip('\0').split('\0'))
        if {item.filename for item in package.infolist() if not item.is_dir()} != expected | {entry}:
            raise ValueError('ZIP file list differs from the Git tree plus the offline constructor')
        files = {}
        for item in package.infolist():
            if not item.is_dir():
                files[item.filename] = sha256(package.read(item)).hexdigest()
        if files[entry] != digest(offline):
            raise ValueError('Offline constructor differs from its ZIP copy')
    stage.replace(output)

print(json.dumps({
    'commit':commit, 'file':output.name, 'bytes':output.stat().st_size, 'sha256':digest(output),
    'entries':len(names), 'offline':{'path':entry,'bytes':offline.stat().st_size,'sha256':files[entry]},
    'fileSha256':files
}, indent=2, ensure_ascii=False))
