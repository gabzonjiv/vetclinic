function togglePass(){const i=document.getElementById('password'),b=document.getElementById('toggle-pass');i.type=i.type==='password'?'text':'password';b.textContent=i.type==='password'?'Показать':'Скрыть';}
async function login(){
  const login=document.getElementById('login').value.trim(),password=document.getElementById('password').value;
  ['login','password','general'].forEach(f=>document.getElementById('err-'+f).textContent='');
  if(!login){document.getElementById('err-login').textContent='Введите логин';return;}
  if(!password){document.getElementById('err-password').textContent='Введите пароль';return;}
  const res=await fetch('php/login.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({login,password})});
  const data=await res.json();
  if(data.success){sessionStorage.setItem('login',data.login);sessionStorage.setItem('role',data.role);window.location.href='index.html';}
  else document.getElementById('err-general').textContent=data.error;
}
