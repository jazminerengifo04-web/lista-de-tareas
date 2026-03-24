const campo=document.getElementById('campo');
const btnAgregar=document.getElementById('btnAgregar');
const lista=document.getElementById('lista');
const contador=document.getElementById('contador');

let totalTareas=0;

function actualizarContador(){
    contador.textContent = totalTareas + " " +( totalTareas === 1 ? 'tarea': 'tareas');
}

function agregarTarea(){
    const texto=campo.value.trim();
    // Utilice la función "trim"para eliminar espacios vacíos

if(texto===''){
    alert('Escribe una tarea antes');
    campo.focus();
    return;
}
// agregar

const li = document.createElement('li');

const span=document.createElement('span');
span.classList.add('texto');
span.textContent= texto;

// eliminar
const boton=document.createElement('button');
boton.classList.add('btnEliminar');
boton.textContent='X';
boton.title='Eliminar';

// elimina la tarea
boton.addEventListener('click', function(e){
    e.stopPropagation();
    lista.removeChild(li);
    totalTareas--;
    actualizarContador();

});

//boton de completar
const btnCompletar=document.createElement('button');
btnCompletar.classList.add('btnCompletar');
btnCompletar.textContent='✓';
btnCompletar.title='completa';

// tarea completada
btnCompletar.addEventListener('click', function(e){
    e.stopPropagation();
    li.classList.toggle('completa')
});

// PARA QUE LOS BOTONES SALGAN JUNTOS
const divBotones = document.createElement('div');
divBotones.classList.add('botones');

divBotones.appendChild(btnCompletar);
divBotones.appendChild(boton);

// EMSAMBLAR

li.appendChild(span);
li.appendChild(divBotones);
lista.appendChild(li);


campo.value = '';
campo.focus();
totalTareas++;
actualizarContador();
}

btnAgregar.addEventListener('click', agregarTarea);
campo.addEventListener('keydown', function(e){
    if(e.key === 'Enter')agregarTarea();
});

// boton ELIMINAR TODAS LAS TAREAS

const btnEliminarTodo=document.getElementById('btnEliminarTodo')

// Elimina todas las tareas
btnEliminarTodo.addEventListener('click', function(){
    if(confirm('¿Desea eliminar todo?')){
        lista.innerHTML=' ';
        totalTareas=0;
        actualizarContador();
    }
});
actualizarContador();






