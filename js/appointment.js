const uLogin=sessionStorage.getItem('login');
if(!uLogin)window.location.href='login.html';
document.getElementById('user-name').textContent=uLogin;
document.getElementById('user-role').textContent=sessionStorage.getItem('role')==='admin'?'Администратор':'Клиент';
function logout(){fetch('php/logout.php').then(()=>{sessionStorage.clear();window.location.href='login.html';});}

function updatePrice(){
  const sel=document.getElementById('service'),price=parseFloat(sel.options[sel.selectedIndex]?.dataset.price||0);
  const box=document.getElementById('price-box');
  box.textContent=price>0?`Стоимость приёма: ${price.toFixed(2)} ₽`:'Выберите услугу';
  document.getElementById('btn-book').disabled=price<=0;
}

async function book(){
  const serviceId=document.getElementById('service').value,doctorId=document.getElementById('doctor').value;
  const petName=document.getElementById('pet_name').value.trim(),petType=document.getElementById('pet_type').value;
  const petBreed=document.getElementById('pet_breed').value.trim(),petAge=document.getElementById('pet_age').value;
  const date=document.getElementById('date').value,time=document.getElementById('time').value;
  const complaint=document.getElementById('complaint').value.trim();

  ['service','doctor','pet_name','pet_type','pet_age','date','time','general'].forEach(f=>document.getElementById('err-'+f).textContent='');
  let ok=true;
  if(!serviceId){document.getElementById('err-service').textContent='Выберите услугу';ok=false;}
  if(!doctorId){document.getElementById('err-doctor').textContent='Выберите врача';ok=false;}
  if(!petName){document.getElementById('err-pet_name').textContent='Введите кличку';ok=false;}
  if(!petType){document.getElementById('err-pet_type').textContent='Выберите вид животного';ok=false;}
  if(!petAge||petAge<0){document.getElementById('err-pet_age').textContent='Укажите возраст';ok=false;}
  if(!date){document.getElementById('err-date').textContent='Выберите дату';ok=false;}
  if(!time){document.getElementById('err-time').textContent='Выберите время';ok=false;}
  if(!ok)return;
  const today=new Date();today.setHours(0,0,0,0);
  if(new Date(date)<today){document.getElementById('err-date').textContent='Дата не может быть в прошлом';return;}

  const res=await fetch('php/appointment.php',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({service_id:parseInt(serviceId),doctor_id:parseInt(doctorId),pet_name:petName,pet_type:petType,pet_breed:petBreed,pet_age:parseInt(petAge),date,time,complaint})});
  const data=await res.json();
  if(data.success){alert('Запись оформлена!');window.location.href='myappointments.html';}
  else document.getElementById('err-general').textContent=data.error;
}

async function load(){
  const[sRes,dRes]=await Promise.all([fetch('php/services.php'),fetch('php/doctors.php')]);
  const services=await sRes.json(),doctors=await dRes.json();
  const sSel=document.getElementById('service'),dSel=document.getElementById('doctor');
  services.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.dataset.price=s.price;o.textContent=`${s.title} — ${s.price} ₽`;sSel.appendChild(o);});
  doctors.forEach(d=>{const o=document.createElement('option');o.value=d.id;o.textContent=`${d.name} (${d.specialty}, стаж ${d.experience} лет)`;dSel.appendChild(o);});
  const pre=new URLSearchParams(location.search).get('id');if(pre){sSel.value=pre;updatePrice();}
}
load();
