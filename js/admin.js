const uLogin=sessionStorage.getItem('login'),uRole=sessionStorage.getItem('role');
if(!uLogin||uRole!=='admin')window.location.href='login.html';
document.getElementById('user-name').textContent=uLogin;
document.getElementById('user-role').textContent='Администратор';
function logout(){fetch('php/logout.php').then(()=>{sessionStorage.clear();window.location.href='login.html';});}

async function loadServices(){
  const res=await fetch('php/admin_services.php'),s=await res.json();
  document.getElementById('services-list').innerHTML=s.map(x=>`<tr><td>${x.title}</td><td>${x.category}</td><td>${x.price} ₽</td><td>${x.duration} мин</td><td><button class="btn-danger" onclick="delService(${x.id})">Удалить</button></td></tr>`).join('');
}
async function addService(){
  const title=document.getElementById('s-title').value.trim(),category=document.getElementById('s-category').value.trim(),price=document.getElementById('s-price').value,duration=document.getElementById('s-duration').value;
  if(!title||!price||!duration){document.getElementById('err-service').textContent='Заполните все поля';return;}
  document.getElementById('err-service').textContent='';
  const res=await fetch('php/admin_services.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,category,price,duration})});
  const data=await res.json();
  if(data.success){['s-title','s-category','s-price','s-duration'].forEach(id=>document.getElementById(id).value='');loadServices();}
}
async function delService(id){
  if(!confirm('Удалить?'))return;
  await fetch('php/admin_services.php',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({id})});loadServices();
}
async function loadAppointments(){
  const res=await fetch('php/admin_appointments.php'),list=await res.json();
  document.getElementById('appointments-list').innerHTML=list.map(a=>`<tr><td>${a.login}<br><small>${a.fio}</small></td><td>🐾 ${a.pet_name} (${a.pet_type})</td><td>${a.title}</td><td>${a.doctor_name}</td><td>${a.appt_date} ${a.appt_time}</td><td>${a.price} ₽</td><td><select class="status-select" onchange="changeStatus(${a.id},this.value)"><option ${a.status==='Новая'?'selected':''}>Новая</option><option ${a.status==='Подтверждена'?'selected':''}>Подтверждена</option><option ${a.status==='Выполнена'?'selected':''}>Выполнена</option><option ${a.status==='Отменена'?'selected':''}>Отменена</option></select></td></tr>`).join('');
}
async function changeStatus(id,status){await fetch('php/admin_appointments.php',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,status})});}
async function loadUsers(){
  const res=await fetch('php/admin_users.php'),users=await res.json();
  document.getElementById('users-list').innerHTML=users.map(u=>`<tr><td>${u.login}</td><td>${u.fio}</td><td>${u.phone}</td><td>${u.email}</td><td>${u.role}</td></tr>`).join('');
}
loadServices();loadAppointments();loadUsers();
