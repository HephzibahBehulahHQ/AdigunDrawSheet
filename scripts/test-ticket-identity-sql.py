"""Disposable PostgreSQL test only: no ports, network, host mounts or real provider."""
import pathlib,subprocess,time
root=pathlib.Path(__file__).resolve().parents[1]
name='drawsheet-ticket-identity-test'
image='postgres:16-alpine@sha256:e7642ac3e515e24afb33f63eb6a21f3326e4c0ae6110129f5ef206ee48502c93'
base=['docker','--host=unix:///var/run/docker.sock']
def run(args,**kw):return subprocess.run(base+args,check=True,**kw)
run(['run','--rm','--detach','--name',name,'--network','none','--memory','256m','--cpus','1','--tmpfs','/var/lib/postgresql/data:rw','-e','POSTGRES_PASSWORD=disposable-only',image],stdout=subprocess.DEVNULL)
try:
 for _ in range(60):
  if subprocess.run(base+['exec',name,'pg_isready','-U','postgres'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL).returncode==0:break
  time.sleep(0.25)
 else:raise RuntimeError('Database readiness timeout')
 run(['exec',name,'mkdir','/work'])
 for source,target in [('supabase/migrations/DRAFT_adigundrawsheet_product_accounts.sql','base.sql'),('supabase/migrations/DRAFT_20261220_ticket_identity.sql','identity.sql'),('supabase/tests/adigundrawsheet_ticket_identity.sql','test.sql')]:run(['cp',str(root/source),name+':/work/'+target])
 run(['exec',name,'psql','-U','postgres','-v','ON_ERROR_STOP=1','-f','/work/test.sql'],stdout=subprocess.DEVNULL)
 replay=subprocess.run(base+['exec',name,'psql','-U','postgres','-v','ON_ERROR_STOP=1','-f','/work/identity.sql'],capture_output=True,text=True)
 assert replay.returncode and 'already exists' in replay.stderr
 print('PASS actual PostgreSQL: active legacy owner; wrong proof/unknown/expired/revoked denied; direct-table denied; repeat migration aborts.')
finally:run(['stop',name],stdout=subprocess.DEVNULL)
