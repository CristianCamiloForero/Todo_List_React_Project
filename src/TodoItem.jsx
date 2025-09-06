import { TrashIcon, PencilSquareIcon, CheckIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'

export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, editarTarea }) {

const [editando, setEditando] = useState(false)
const [nuevoTexto, setNuevoTexto] = useState(tarea.text)

return (
<div className="flex items-center gap-3 justify-between border-b border-gray-300 p-3 shadow-sm rounded">
    {editando ? (
        <div className="flex items-center gap-2 w-full">
            <input type="text" value={nuevoTexto} onChange={(e) => setNuevoTexto(e.target.value)} className="flex-1 p-1 border border-gray-300 rounded" />
            <button className="bg-green-500 text-white px-2 py-1 rounded" onClick={() => { if(nuevoTexto.trim()){ editarTarea(tarea.id, nuevoTexto); setEditando(false) } }}>
                <CheckIcon className="w-5 h-5" />
            </button>
        </div>
    ) : (
        <>
            <span className={tarea.completed ? 'line-through' : 'text-gray-400'}>{tarea.text}</span>
            <input className="w-4 h-4" type="checkbox" checked={tarea.completed} onChange={() => toggleCompleted(tarea.id)} />
            <button onClick={() => setEditando(true)}>
                <PencilSquareIcon className="w-5 h-5 text-yellow-500" />
            </button>
            <button>
                <TrashIcon className="w-5 h-5 text-red-500" onClick={() => eliminarTarea(tarea.id)} />
            </button>
        </>
    )}
</div>
)
}