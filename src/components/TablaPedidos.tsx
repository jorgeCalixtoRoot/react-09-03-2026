interface Pedido {
  id: string
  cliente: string
  total: number
  estado: 'Pendiente'|'Entregado'|'Cancelado'
}

const pedidos: Pedido[] = [
     { id: "#ORD-772", cliente: "Maria Casals", total: 125.50, estado: 'Entregado' },
     { id: "#ORD-891", cliente: "Juan Topo", total: 45.00, estado: 'Pendiente' }, 
     { id: "#ORD-902", cliente: "Sara Vega", total: 210.99, estado: 'Entregado' },
     { id: "#ORD-115", cliente: "Pedro Picapiedra", total: 89.00, estado: 'Cancelado' }
]

const colores = {
  Entregado: 'bg-green-400',
  Pendiente: 'bg-orange-400',
  Cancelado: 'bg-red-400'
}

const TablaPedidos = () => {
  return (
    <table className="w-full text-left">
      <thead>
        <tr><th>ID</th><th>Cliente</th><th>Total</th><th>Estado</th></tr>
      </thead>
      <tbody>
        {pedidos.map(p => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.cliente}</td>
            <td>{p.total}</td>
            <td>
              <span className={`rounded-full px-2 text-sm text-white ${colores[p.estado]}`}>
                {p.estado}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default TablaPedidos