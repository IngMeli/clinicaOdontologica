# Manual del Administrador del Sistema

## 1. ¿Para qué sirve este manual?

Este manual describe el uso del sistema con el rol **Administrador del sistema**. El administrador configura la estructura del sistema (usuarios, roles, menú y especialidades), supervisa la operación completa de la clínica y puede consultar o gestionar los módulos clínicos, financieros, de inventario, farmacia, reportes y auditoría.

Credenciales de demostración:

- Usuario: `admin@clinica.test`
- Contraseña: `password`

## 2. Alcance del rol

El administrador puede:

- Crear y administrar usuarios, roles, permisos y menú.
- Gestionar especialidades y horarios de los doctores.
- Gestionar pacientes, agenda, consultas y odontograma.
- Gestionar planes de tratamiento existentes y el catálogo de tratamientos.
- Consultar e imprimir recetas.
- Gestionar inventario, pagos, ventas de farmacia y reportes.
- Consultar y imprimir la auditoría completa.

Restricciones importantes del rol:

- **No crea planes de tratamiento nuevos** ni emite recetas: esas acciones corresponden al doctor.
- **No crea tratamientos nuevos** en el catálogo; puede editarlos y desactivarlos.
- **No registra ventas de farmacia**; puede consultarlas y anularlas.
- El rol administrador no se puede modificar desde la matriz de roles.

## 3. Inicio de sesión

1. Abra la URL del sistema.
2. Escriba su correo y contraseña.
3. Marque **Recordarme** solo en un equipo de confianza.
4. Pulse **Iniciar sesión**.

Si las credenciales son incorrectas, el intento fallido queda registrado en auditoría.

## 4. Panel de control

Al iniciar sesión se muestra el **Panel** con indicadores generales:

- Pacientes registrados.
- Citas de hoy y citas pendientes.
- Planes de tratamiento activos.
- Ingresos del mes y pagos pendientes.
- Productos con stock bajo.
- Visitas del día y actividad de inicio de sesión.

También incluye gráficos de ingresos por mes, citas por estado, intentos de sesión, páginas más visitadas y recursos más accedidos.

## 5. Administración de usuarios

Ruta: **Administración → Usuarios** (`/admin/usuarios`).

### 5.1 Crear un usuario

1. Pulse **Nuevo usuario**.
2. Complete los datos de la cuenta:
   - Nombre completo.
   - Correo electrónico.
   - Teléfono.
   - Contraseña y confirmación.
3. En **Roles del usuario**, marque el rol que corresponda.
4. Si el rol es **Doctor**, complete la especialidad y el número de licencia.
5. Si el rol es **Paciente**, complete los datos de la ficha clínica que aparecen en el formulario.
6. Pulse **Guardar**.

El correo debe ser único. La contraseña debe cumplir la longitud mínima indicada por el sistema.

### 5.2 Editar, activar o desactivar

1. Localice al usuario con el buscador o los filtros.
2. Pulse el botón de edición.
3. Modifique los datos o los roles.
4. Para cambiar la contraseña, escriba una nueva; si se deja en blanco, se conserva la actual.
5. La casilla **Cuenta activa** permite habilitar o bloquear el inicio de sesión.
6. Guarde los cambios.

Desactivar una cuenta no borra su historial; solo impide que inicie sesión.

### 5.3 Buenas prácticas

- Asigne solo el rol necesario para cada persona.
- No comparta cuentas entre varios empleados.
- Desactive de inmediato las cuentas de personal que ya no trabaja en la clínica.
- Revise periódicamente la lista de usuarios activos.

## 6. Roles y permisos

Ruta: **Administración → Roles y permisos** (`/admin/roles`).

La pantalla muestra una tarjeta por rol con la matriz de permisos agrupada por módulo: Panel, Pacientes, Agenda, Consultas, Odontograma, Tratamientos, Planes, Recetas, Inventario, Pagos, Métodos de pago, Reportes, Auditoría, Usuarios, Roles, Menú, Especialidades, Configuración y Portal.

1. Marque o desmarque los permisos del rol.
2. Pulse **Guardar** en la tarjeta del rol.
3. Los usuarios con ese rol reciben el cambio en su siguiente inicio de sesión.

El rol **administrador** está bloqueado y conserva todos los permisos para evitar dejar el sistema sin administración.

## 7. Menú dinámico

Ruta: **Administración → Menú** (`/admin/menu`).

Permite controlar los elementos del menú lateral:

- Crear un elemento raíz o hijo.
- Definir etiqueta, icono, ruta o URL.
- Asociar un permiso; el elemento solo se muestra a quien lo tenga.
- Cambiar el orden.
- Activar o desactivar el elemento.
- Eliminar un elemento que ya no se use.

Después de cambiar el menú, recargue la página para ver el resultado.

## 8. Especialidades y horarios

Ruta: **Administración → Especialidades y horarios** (`/admin/especialidades`).

### 8.1 Crear o editar una especialidad

1. Complete nombre, descripción y color.
2. Guarde la especialidad.
3. Use el interruptor de estado para activarla o desactivarla.

### 8.2 Asignar horarios a un doctor

1. Seleccione el doctor.
2. Elija el día de la semana.
3. Defina hora de inicio y hora de fin.
4. Guarde el turno.

El sistema valida que el horario no se solape con otro turno del mismo doctor. La agenda usa estos horarios para aceptar o rechazar citas.

## 9. Pacientes

Ruta: **Clínica → Pacientes** (`/pacientes`).

### 9.1 Registrar un paciente

1. Pulse **Nuevo paciente**.
2. Complete nombres, apellidos, cédula, fecha de nacimiento, género, grupo sanguíneo, teléfono, correo, dirección, contacto de emergencia, alergias y notas médicas.
3. Guarde. El código de paciente se genera automáticamente.

### 9.2 Consultar la ficha

La ficha muestra datos personales, contacto, alergias, estado, próximas citas, total pagado e historial clínico. Desde ahí puede:

- Crear una cita.
- Crear un plan de tratamiento.
- Emitir una receta.
- Editar los datos.
- Desactivar o reactivar al paciente.

### 9.3 Acceso al portal del paciente

En la ficha del paciente, tarjeta **Acceso al portal**:

1. Pulse **Crear acceso**.
2. Indique correo y contraseña.
3. El sistema crea una cuenta con rol **Paciente** vinculada a esa ficha.

También puede **Restablecer contraseña**, **Desactivar acceso** o **Activar acceso**. El paciente solo verá su propia información.

## 10. Agenda

Ruta: **Clínica → Agenda** (`/agenda`).

La agenda se muestra por semana. Puede filtrar por doctor y por estado, y navegar entre semanas.

### 10.1 Crear una cita

1. Pulse **Nueva cita**.
2. Seleccione paciente y doctor.
3. Indique fecha, hora y duración.
4. Escriba el motivo y las notas.
5. Guarde.

El sistema valida que el horario esté dentro de la disponibilidad del doctor y que no exista otra cita en el mismo horario.

### 10.2 Confirmar asistencia o inasistencia

En cada tarjeta de cita programada o confirmada aparecen los botones:

- **Asistió:** marca la cita como atendida y genera automáticamente la consulta clínica.
- **No asistió:** pide confirmación y marca la cita como no asistida, liberando el horario.

También puede hacerlo desde el detalle de la cita, en **Acciones de estado**, junto con **Confirmar cita** y **Cancelar cita**.

### 10.3 Reagendar o cancelar

Abra el detalle de la cita y pulse **Editar** para cambiar fecha, hora, doctor o duración. Para cancelar, use **Cancelar cita** y confirme.

## 11. Consultas y odontograma

Ruta: **Clínica → Consultas** (`/consultas`).

La lista muestra las consultas con búsqueda por código, paciente, motivo o diagnóstico, y filtros por doctor y rango de fechas. No muestra el estado como columna porque toda consulta listada ya es una atención registrada.

### 11.1 Atender una consulta

1. Marque la cita como **Asistió** desde la agenda o el detalle de la cita. La consulta se crea automáticamente.
2. Abra la consulta desde la agenda, la lista o la ficha del paciente.
3. Registre motivo, diagnóstico, notas y evolución.
4. Guarde los cambios.
5. Marque hallazgos en el odontograma: diente, superficie y condición.
6. Al terminar, pulse **Cerrar consulta**.

La consulta cerrada queda bloqueada para edición y conserva el historial. El odontograma es acumulativo por paciente.

## 12. Planes de tratamiento

Ruta: **Clínica → Planes de tratamiento** (`/planes-tratamiento`).

El administrador puede consultar todos los planes y gestionar los existentes:

- Agregar, editar o eliminar procedimientos mientras el plan esté en borrador.
- Aprobar un plan en borrador.
- Iniciar el tratamiento.
- Registrar avances por procedimiento.
- Marcar el plan como completado o cancelarlo.

No puede crear un plan nuevo desde cero; esa acción está reservada al doctor. Si un paciente necesita un plan nuevo, solicítelo al odontólogo responsable.

## 13. Catálogo de tratamientos

Ruta: **Clínica → Catálogo de tratamientos** (`/tratamientos`).

Permite consultar el catálogo, editar precios, duración y descripción, y activar o desactivar tratamientos. El administrador no crea tratamientos nuevos; esa acción corresponde al encargado.

## 14. Recetas

Ruta: **Clínica → Recetas** (`/recetas`).

El administrador puede consultar las recetas emitidas, ver su detalle e imprimirlas. No puede emitir recetas nuevas.

## 15. Inventario

Ruta: **Operaciones → Inventario** (`/inventario`).

### 15.1 Productos

- **Nuevo producto:** SKU, nombre, categoría, unidad, stock mínimo, precio de venta y stock inicial.
- **Editar:** actualiza datos del producto.
- **Stock:** registra entradas, salidas o ajustes.
- **Activar/desactivar:** controla si el producto puede venderse.

### 15.2 Stock y lotes

En **Stock** puede registrar:

- Compra o entrada de mercadería.
- Salida por vencimiento, pérdida o consumo interno.
- Ajuste positivo o negativo.
- Lote, fecha de vencimiento, costo unitario, proveedor y motivo.

El sistema impide dejar stock negativo y descuenta por lotes según vencimiento (FIFO) cuando se vende.

### 15.3 Proveedores, categorías y movimientos

- **Proveedores:** crear, editar, activar o desactivar.
- **Categorías:** crear, editar o eliminar.
- **Movimientos:** consultar entradas, salidas, ajustes, ventas y devoluciones con su referencia y usuario.

## 16. Pagos

Ruta: **Operaciones → Pagos** (`/pagos`).

### 16.1 Registrar un pago

1. Pulse **Registrar pago**.
2. Seleccione paciente (opcional) y tipo de pago.
3. Indique monto, moneda, método y estado.
4. Si el estado es **Pagado**, el sistema emite el recibo automáticamente.
5. Si el método es **QR**, se genera el código y la referencia.
6. Guarde.

### 16.2 Cambiar estado

Abra el detalle del pago y use **Cambiar estado**. Al pasar a **Pagado** se emite el recibo; al pasar a **Anulado** o **Reembolsado**, el recibo se actualiza.

### 16.3 Planes de pago

En **Planes de pago** puede crear un plan con total y número de cuotas, consultar vencimientos y pagar cuotas. También puede cancelar un plan; las cuotas pendientes se anulan.

## 17. Ventas de farmacia

Ruta: **Operaciones → Ventas de farmacia** (`/ventas-farmacia`).

El administrador puede:

- Consultar ventas, filtrar por número o paciente y ver métricas del día y del mes.
- Abrir el detalle e **Imprimir** el comprobante.
- **Anular** una venta completada, lo que restaura el stock y anula el pago y el comprobante asociados.

No puede registrar una venta nueva. Esa acción corresponde al **Encargado de farmacia**.

## 18. Reportes

Ruta: **Análisis → Reportes** (`/reportes`).

1. Seleccione el rango de fechas.
2. Pulse **Actualizar**.
3. Revise ingresos por día, ingresos por tipo, estado de pagos, citas por estado, tratamientos más facturados y productos más vendidos.
4. Use **Exportar CSV** para descargar los datos o **Imprimir** para generar una versión imprimible.

## 19. Auditoría

Ruta: **Análisis → Auditoría** (`/auditoria`).

Muestra:

- Totales de intentos de sesión, intentos fallidos, IPs distintas, accesos y acciones.
- Últimos inicios de sesión.
- Accesos recientes a recursos.
- Bitácora de acciones con usuario, fecha y detalle.
- Páginas y recursos más utilizados.

Pulse **Imprimir todo** para abrir el reporte completo de auditoría en una pestaña nueva. El navegador abre el diálogo de impresión; puede imprimir o guardar como PDF.

## 20. Configuración personal

En el menú de usuario:

- **Perfil:** nombre, correo y otros datos de contacto.
- **Seguridad:** cambio de contraseña. El sistema puede solicitar la contraseña actual.
- **Apariencia:** tema claro/oscuro, tamaño de letra y alto contraste.

Estos cambios son personales y no afectan a otros usuarios.

## 21. Resolución de problemas

| Situación | Qué hacer |
| --- | --- |
| No aparece un módulo en el menú | Revise el rol y la matriz de permisos; el menú se recalcula al iniciar sesión. |
| No puedo crear un plan o una receta | Es una restricción del rol administrador; debe hacerlo un doctor. |
| No puedo vender en farmacia | Es una restricción del rol; debe hacerlo el encargado de farmacia. |
| Un horario no se puede guardar | Verifique que esté dentro de la disponibilidad del doctor y que no se solape. |
| Una cita no se puede marcar como atendida | Solo se permite desde programada o confirmada, y una vez atendida no admite más transiciones. |
| Un pago no genera recibo | El recibo se emite solo cuando el estado es **Pagado**. |
| Necesito recuperar un cambio | Revise la auditoría; el sistema no elimina el historial de acciones. |
