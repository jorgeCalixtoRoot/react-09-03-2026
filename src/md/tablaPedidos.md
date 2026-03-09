# Ejercicio Propuesto: El Panel de Pedidos

## Contexto
Estas construyendo el panel de administracion de una tienda online. Necesitas mostrar los ultimos pedidos recibidos.

## Instrucciones para los alumnos
1. Crea un componente llamado `TablaPedidos.tsx`.
2. Define una interfaz `Pedido` con estas propiedades:
	- `id: string` (ejemplo: `"#1025"`)
	- `cliente: string`
	- `total: number`
	- `estado`: debe ser `"Entregado"`, `"Pendiente"` o `"Cancelado"`.
3. Crea un array de 4 o 5 pedidos de prueba.
4. Dibuja una tabla con Tailwind que muestre estos datos.
5. Aplica logica visual al estado con un badge redondeado y colores:
	- `Entregado`: verde.
	- `Pendiente`: amarillo/naranja.
	- `Cancelado`: rojo.

## Datos de ejemplo (TypeScript)
```ts
const pedidos: Pedido[] = [
  { id: "#ORD-772", cliente: "Maria Casals", total: 125.5, estado: "Entregado" },
  { id: "#ORD-891", cliente: "Juan Topo", total: 45.0, estado: "Pendiente" },
  { id: "#ORD-902", cliente: "Sara Vega", total: 210.99, estado: "Entregado" },
  { id: "#ORD-115", cliente: "Pedro Picapiedra", total: 89.0, estado: "Cancelado" },
]
```

## Tabla de pedidos (vista previa)
| ID       | Cliente          | Total  | Estado    |
|----------|------------------|--------|-----------|
| #ORD-772 | Maria Casals     | 125.50 | Entregado |
| #ORD-891 | Juan Topo        | 45.00  | Pendiente |
| #ORD-902 | Sara Vega        | 210.99 | Entregado |
| #ORD-115 | Pedro Picapiedra | 89.00  | Cancelado |