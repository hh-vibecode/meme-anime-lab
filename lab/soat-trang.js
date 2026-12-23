// 👀 SOÁT TRANG LAB đúng như anh thấy (19/12: chỉ kiểm file trên R2 nên báo "lên rồi" mà trang lại giấu video). Chạy nền: node lab/soat-trang.js → http://127.0.0.1:8799/ (trang trên máy + dữ liệu thật R2, tự tắt sau 4 phút),
// rồi chụp bằng chaos-battle-lab/tools/x/cdp.js --url http://127.0.0.1:8799/ (localStorage labTab=studio, labCanh=<mã cảnh>; waitfor '.it').
const R2=require('../../chaos-battle-lab/tools/x/r2.js'),http=require('http'),fs=require('fs');
const get=async k=>{for(let i=0;i<4;i++)try{const r=await fetch(R2.presign(k,600));return r.ok?await r.json():null}catch(e){}return null};
http.createServer(async(q,s)=>{const u=decodeURIComponent(q.url.split('?')[0]);try{
 if(u==='/'){s.setHeader('content-type','text/html; charset=utf-8');return s.end(fs.readFileSync(__dirname+'/index.html'))}
 if(u==='/api/studio'){const L=(await Promise.all((await R2.list('studio/canh/')).map(o=>get(o.key)))).filter(Boolean).sort((x,y)=>x.id<y.id?-1:1);s.setHeader('content-type','application/json');return s.end(JSON.stringify({viec:await get('studio/viec.json'),canh:L}))}
 if(u.startsWith('/r2/')&&u.endsWith('.json')){s.setHeader('content-type','application/json');return s.end(JSON.stringify(await get(u.slice(4))))}   // danh mục đọc bằng fetch: phát cùng tên miền như Worker (chuyển hướng sang R2 thì bị chặn CORS)
 if(u.startsWith('/r2/')){s.statusCode=302;s.setHeader('location',R2.presign(u.slice(4),600));return s.end()}
 }catch(e){} s.statusCode=404;s.end('{}')}).listen(+process.env.PORT||8799,'127.0.0.1');setTimeout(()=>process.exit(),240000);
