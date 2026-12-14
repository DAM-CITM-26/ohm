// Cinco estrellas que se pulsan para dar una nota (valor + onCambio)
import estilos from './EstrellasPulsables.module.css'

export function EstrellasPulsables({ valor, onCambio }) {
  return (
    <div className={estilos.estrellas} role="group" aria-label={`Tu nota: ${valor} de 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} de 5`}
          aria-pressed={n <= valor}
          onClick={() => onCambio(n)}
        >
          {n <= valor ? '★' : '☆'}
        </button>
      ))}
    </div>
  )
}