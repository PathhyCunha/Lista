/**
 * Adiciona uma nova tarefa à lista de tarefas.
 * 
 * @function addTask
 * @returns {void} Não retorna valor.
 */

function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Digite uma tarefa antes de adicionar!');
    return;
  }

  const taskList = document.getElementById('taskList');
/**
   * Elemento <li> que representa uma tarefa.
   * @type {HTMLLIElement}
   */

  const li = document.createElement('li');
  li.classList.add('task-item');

   /**
   * Caixa de seleção para marcar tarefa como concluída.
   * @type {HTMLInputElement}
   */

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', () => {
    label.style.textDecoration = checkbox.checked ? 'line-through' : 'none';
  });

  /**
   * Texto da tarefa.
   * @type {HTMLLabelElement}
   */

  const label = document.createElement('label');
  label.textContent = taskText;

  /**
   * Botão para editar a tarefa.
   * @type {HTMLButtonElement}
   */

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Editar';
  editBtn.addEventListener('click', () => {
    const novoTexto = prompt('Edite a tarefa:', label.textContent);
    if (novoTexto !== null && novoTexto.trim() !== '') {
      label.textContent = novoTexto;
    }
  });

   /**
   * Botão para excluir a tarefa.
   * @type {HTMLButtonElement}
   */
  
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Excluir';
  deleteBtn.addEventListener('click', () => {
    taskList.removeChild(li);
  });

  li.appendChild(checkbox);
  li.appendChild(label);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = '';
}
