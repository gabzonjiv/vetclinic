const uLogin=sessionStorage.getItem('login');
if(!uLogin)window.location.href='login.html';
document.getElementById('user-name').textContent=uLogin;
document.getElementById('user-role').textContent=sessionStorage.getItem('role')==='admin'?'Администратор':'Клиент';
function logout(){fetch('php/logout.php').then(()=>{sessionStorage.clear();window.location.href='login.html';});}

const badgeClass={Новая:'badge-new',Подтверждена:'badge-confirmed',Выполнена:'badge-done',Отменена:'badge-cancelled'};
async function load(){
  const res=await fetch('php/appointment.php'),list=await res.json();
  document.getElementById('list').innerHTML=list.length?list.map(a=>`
    <div class="appt-card">
      <div>
        <div class="appt-header"><div class="appt-title">🩺 ${a.title}</div><span class="badge ${badgeClass[a.status]||'badge-new'}">${a.status}</span></div>
        <div class="appt-meta">👨‍⚕️ ${a.doctor_name}<br>📅 ${a.appt_date} в ${a.appt_time}<br>⏱ ${a.duration} мин${a.complaint?'<br>💬 '+a.complaint:''}</div>
        <div class="pet-chip">🐾 ${a.pet_name} · ${a.pet_type} · ${a.pet_age} лет</div>
        <div class="price-tag">${a.price} ₽</div>
      </div>
      <button class="btn-danger" onclick="cancel(${a.id})" ${a.status==='Отменена'?'disabled':''}>Отменить</button>
    </div>`).join(''):'<div class="empty"><div class="empty-icon">📋</div><p>Записей пока нет</p><a href="index.html">Записаться к врачу →</a></div>';
}
async function cancel(id){
  if(!confirm('Отменить запись?'))return;
  await fetch('php/appointment.php',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({id})});load();
}
load();
