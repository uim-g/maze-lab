"""Optional BLE training receiver. Requires bleak and compatible firmware."""
import asyncio,struct,sys,csv
from pathlib import Path
fmt=struct.Struct('<IHBBhhhHbbH')
uuid='72af0301-9649-447a-a40f-8ae01b381721'
def decode(raw):
    ms,n,ir,state,l,r,g,v,a,b,flags=fmt.unpack(raw)
    return [ms,n,*[(ir>>i)&1 for i in range(8)],state,l/10,r/10,g/10,v/1000,a,b,flags]
async def main():
    from bleak import BleakClient
    stop=asyncio.Event()
    with Path(sys.argv[2]).open('x',newline='') as file:
        w=csv.writer(file)
        w.writerow(['ms','seq',*['IR'+str(i+1) for i in range(8)],'state','left_rpm','right_rpm','gz_deg_s','V','left_pct','right_pct','flags'])
        def notify(_,data):
            if len(data)!=fmt.size:
                print('Invalid packet size',len(data));return
            row=decode(data);w.writerow(row)
            if row[1]%10==0:
                file.flush();print(row[0],'ms',row[11:15])
        async with BleakClient(sys.argv[1],disconnected_callback=lambda _:stop.set()) as dev:
            await dev.start_notify(uuid,notify)
            await stop.wait()
if __name__=='__main__':asyncio.run(main())
