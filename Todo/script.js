const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');
const clearBtn = document.getElementById('clearBtn');
const countEl = document.getElementById('count');

let tasks = JSON.parse(localStorage.getItem('mirza_tasks') || '[]');

function render(){
  list.innerHTML = '';
  tasks.forEach((t, idx)=>{
    const li = document.createElement('li');
    li.className = 'task' + (t.done ? ' completed' : '');
    li.innerHTML = `
      <input type="checkbox" class="chk" data-i="${idx}" ${t.done?'checked':''}/>
      <div class="title">${escapeHtml(t.text)}</div>
      <button class="del" data-i="${idx}" aria-label="delete">✖</button>
    `;
    list.appendChild(li);
  });
  updateCount();
  localStorage.setItem('mirza_tasks', JSON.stringify(tasks));
}

function updateCount(){
  const total = tasks.length;
  const left = tasks.filter(t=>!t.done).length;
  countEl.textContent = `${left} of ${total} tasks active`;
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const v = input.value.trim();
  if(!v) return;
  tasks.unshift({text:v, done:false});
  input.value = '';
  render();
});

list.addEventListener('click', e=>{
  const idx = e.target.dataset.i;
  if(!idx && idx !== '0') return;
  if(e.target.classList.contains('del')){
    tasks.splice(idx,1);
    render();
  } else if(e.target.classList.contains('chk')){
    tasks[idx].done = e.target.checked;
    render();
  }
});

clearBtn.addEventListener('click', ()=>{
  tasks = tasks.filter(t=>!t.done);
  render();
});

function escapeHtml(s){ return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

render();
