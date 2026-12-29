const BASE=import.meta.env.VITE_API_URL||'http://localhost:5000/api';
export function getToken(){return localStorage.getItem('pg_token');}
export async function api(path,options={}){
 const headers={'Content-Type':'application/json',...(options.headers||{})};
 if(getToken())headers.Authorization=`Bearer ${getToken()}`;
 const r=await fetch(`${BASE}${path}`,{...options,headers});
 const data=await r.json().catch(()=>({message:'Unexpected server response'}));
 if(!r.ok)throw new Error(data.message||'Request failed');return data;
}
