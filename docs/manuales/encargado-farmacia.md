# Manual del Encargado de Farmacia (Farmacéutico/a)

## 1. ¿Para qué sirve este manual?

Este manual describe el uso del sistema con el rol **Encargado de farmacia**. Este rol está pensado para el farmacéutico o responsable de la farmacia de la clínica: administra el inventario, registra ventas y controla los pagos generados por esas ventas.

Credenciales de demostración:

- Usuario: `farmacia@clinica.test`
- Contraseña: `password`

## 2. Alcance del rol

El encargado de farmacia puede:

- Consultar el panel general.
- Gestionar el inventario: productos, proveedores, categorías, lotes, stock y movimientos.
- Registrar ventas de farmacia y anularlas.
- Imprimir comprobantes de venta.
- Consultar y gestionar **solo los pagos de tipo farmacia**.
- Editar su perfil, contraseña y apariencia.

Restricciones importantes:

- **No accede a pacientes, agenda, consultas, planes ni recetas.**
- **No crea pagos genéricos ni planes de pago.**
- **No administra usuarios, roles, menú ni especialidades.**
- **No accede a reportes ni a auditoría.**
- En **Pagos** solo verá los cobros generados por ventas de farmacia; no los pagos de tratamientos, consultas o cuotas.

## 3. Inicio de sesión

1. Abra la URL del sistema.
2. Escriba su correo y contraseña.
3. Pulse **Iniciar sesión**.

## 4. Panel de control

El panel muestra indicadores generales de la clínica: pacientes, citas, ingresos del mes, pagos pendientes, stock bajo y actividad de sesión. Para la farmacia son especialmente útiles:

- **Productos con stock bajo.**
- **Pagos pendientes.**
- **Ingresos del mes.**

## 5. Inventario

Ruta: **Operaciones → Inventario** (`/inventario`).

### 5.1 Crear un producto

1. Pulse **Nuevo producto**.
2. Complete:
   - SKU.
   - Nombre.
   - Categoría.
   - Unidad de venta.
   - Stock mínimo.
   - Precio de venta.
   - Stock inicial.
3. Si registra stock inicial, indique lote, vencimiento, costo y proveedor.
4. Guarde.

El producto queda disponible para la venta si está activo y tiene stock.

### 5.2 Editar un producto

1. Busque el producto por SKU, nombre o unidad.
2. Pulse el botón de edición.
3. Actualice precio, stock mínimo, categoría o descripción.
4. Guarde.

### 5.3 Registrar stock

1. En la fila del producto, pulse **Stock**.
2. Seleccione el tipo de movimiento:
   - Compra o entrada.
   - Salida por vencimiento, pérdida o consumo.
   - Ajuste positivo o negativo.
3. Indique cantidad, lote, vencimiento, costo, proveedor y motivo.
4. Guarde.

El sistema:

- No permite stock negativo.
- Descuenta por lotes según la fecha de vencimiento (FIFO).
- Registra cada movimiento con el usuario y la fecha.

### 5.4 Proveedores y categorías

- **Proveedores:** cree, edite, active o desactive proveedores.
- **Categorías:** cree, edite o elimine categorías de productos.
- **Movimientos:** consulte el historial completo con filtros por producto y tipo.

### 5.5 Productos con stock bajo

Use el filtro de stock del inventario o revise el indicador del panel. Reponga los productos antes de que lleguen a cero.

## 6. Ventas de farmacia

Ruta: **Operaciones → Ventas de farmacia** (`/ventas-farmacia`).

### 6.1 Registrar una venta

1. Pulse **Nueva venta**.
2. Seleccione el paciente:
   - Si es un paciente de la clínica, búsquelo por nombre o código.
   - Si es una venta de mostrador, deje **Consumidor final**.
3. Opcionalmente, asocie una receta.
4. Agregue los productos:
   - Seleccione el producto.
   - Indique la cantidad.
   - Ajuste el precio si es necesario.
5. Aplique un descuento si corresponde.
6. Revise el subtotal, el descuento y el total.
7. Pulse **Registrar venta**.

Al confirmar:

- Se descuenta el stock por lotes.
- Se genera el número de venta.
- Si hay un paciente asociado y el total es mayor a cero, se crea un **pago de tipo farmacia** y su **recibo**.
- La venta queda en estado **Completada**.

> Si la venta es a consumidor final, no se genera pago ni recibo asociado; el comprobante de la venta se puede imprimir desde el detalle.

### 6.2 Consultar ventas

La lista permite:

- Buscar por número de venta o paciente.
- Filtrar por estado.
- Ver las métricas del día y del mes.
- Abrir el detalle de cada venta.

### 6.3 Imprimir el comprobante

Abra la venta y pulse **Imprimir**. Se abre una versión imprimible con los datos de la farmacia, el paciente, los productos y el total.

### 6.4 Anular una venta

1. Abra una venta **Completada**.
2. Pulse **Anular**.
3. Confirme la acción.

Al anular:

- Se restaura el stock y los lotes.
- Se registra el movimiento de devolución.
- El pago asociado pasa a **Anulado**.
- El comprobante pasa a **Anulado**.
- La venta queda en estado **Anulada**.

La anulación queda registrada en auditoría. Úsela solo cuando sea necesario y con una razón válida.

## 7. Pagos de farmacia

Ruta: **Operaciones → Pagos** (`/pagos`).

El encargado de farmacia ve únicamente los pagos de tipo **Farmacia**:

- Cobros generados automáticamente por las ventas con paciente.
- Monto, fecha, método, estado y recibo.
- Métricas de ingresos de farmacia del mes, cobrado hoy y saldo pendiente.

### 7.1 Confirmar o corregir un pago

1. Abra el pago.
2. Revise el detalle, el paciente y el recibo.
3. En **Cambiar estado**, seleccione el estado correcto.
4. Pulse **Guardar estado**.

Si el pago pasa a **Pagado**, se emite el recibo. Si se anula o reembolsa, el recibo se actualiza.

### 7.2 Lo que no puede hacer

- Crear pagos genéricos.
- Crear o modificar planes de pago.
- Ver pagos de tratamientos, consultas o cuotas.
- Administrar métodos de pago.

## 8. Configuración personal

En el menú de usuario puede:

- Editar su perfil.
- Cambiar su contraseña.
- Ajustar tema, tamaño de letra y contraste.

## 9. Flujo diario recomendado

1. Revise el stock bajo al iniciar la jornada.
2. Registre las compras o entradas de mercadería.
3. Venda con receta o a consumidor final.
4. Verifique que el stock se haya descontado correctamente.
5. Revise los pagos de farmacia del día.
6. Al final del día, revise ventas anuladas y movimientos de stock.

## 10. Resolución de problemas

| Situación | Qué hacer |
| --- | --- |
| No puedo vender un producto | Verifique que esté activo y con stock disponible. |
| El sistema rechaza la cantidad | El stock es insuficiente; registre una entrada o ajuste el stock. |
| No aparece un paciente en la venta | Verifique que el paciente esté activo; si es venta de mostrador, use **Consumidor final**. |
| No se generó pago ni recibo | La venta fue a consumidor final o el total es cero. |
| No puedo anular una venta | La venta ya está anulada o no tiene estado completado. |
| Solo veo pagos de farmacia | Es correcto: el rol está limitado a los cobros de farmacia. |
| No puedo crear un plan de pago | Es una restricción del rol; los planes son de secretaría, encargado o administrador. |
| El pago no tiene recibo | El recibo se emite al estado **Pagado**. |
