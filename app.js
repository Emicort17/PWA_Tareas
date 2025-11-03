const db = new PouchDB('tareas');

const inputName = document.getElementById('nombre');
const inputDate = document.getElementById('fecha');

const btnAdd = document.getElementById('btnAdd');
const btnList = document.getElementById('btnList');

btnList.addEventListener('click', (event) => {
    db.allDocs(
        {
            include_docs: true
        }
    )
        .then((result) => {
            console.log('Resultado:', result);
        })

})

btnAdd.addEventListener('click', (event) => {
    const tarea = {
        _id: new Date().toISOString(),
        nombre: inputName.value,
        fecha: inputDate.value
    }

    db.put(tarea)
        .then((result) => {
            console.log('Exito', result);
            inputName.value = '';
            inputDate.value = '';

        })
        .catch((err) => {
            console.log('error', er);

        })

})

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/PWA_Tareas/sw.js')
            .then(reg => console.log('Registro SW exitoso: ', reg))
            .catch(err => console.error('Error de registro SW: ', err));
    });
}