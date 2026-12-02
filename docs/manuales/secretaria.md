# Manual de la Secretaría

## 1. ¿Para qué sirve este manual?

Este manual describe el uso del sistema con el rol **Secretaría**. La secretaría es el primer contacto con el paciente: registra y actualiza datos, agenda citas, confirma asistencia, registra pagos y consulta la información clínica y de farmacia sin modificarla.

Credenciales de demostración:

- Usuario: `secretaria@clinica.test`
- Contraseña: `password`

## 2. Alcance del rol

La secretaría puede:

- Registrar y actualizar pacientes.
- Crear, editar, reagendar y cancelar citas.
- Confirmar asistencia o inasistencia.
- Consultar consultas, planes de tratamiento y recetas.
- Consultar inventario y ventas de farmacia.
- Registrar pagos y planes de pago, y pagar cuotas.
- Consultar reportes y especialidades.
- Editar su perfil, contraseña y apariencia.

Restricciones importantes:

- **No vende en farmacia.** Puede ver las ventas, pero el botón **Nueva venta** no aparece y las rutas de venta están bloqueadas.
- **No anula ventas de farmacia** ni cambia el estado de pagos.
- **No crea ni edita consultas** ni modifica el odontograma.
- **No crea ni edita planes de tratamiento**; solo los consulta.
- **No emite recetas**; solo las consulta e imprime.
- **No desactiva pacientes.**
- **No administra usuarios, roles, menú ni horarios**; solo consulta especialidades.
- **No crea el acceso al portal del paciente**; esa acción corresponde a administración o encargado.

## 3. Inicio de sesión

1. Abra la URL del sistema.
2. Escriba su correo y contraseña.
3. Pulse **Iniciar sesión**.

## 4. Panel de control

El panel muestra un resumen de la clínica: pacientes, citas de hoy, citas pendientes, ingresos del mes, pagos pendientes, stock bajo y actividad de sesión. Sirve como vista rápida antes de empezar la jornada.

## 5. Pacientes

Ruta: **Clínica → Pacientes** (`/pacientes`).

### 5.1 Registrar un paciente

1. Pulse **Nuevo paciente**.
2. Complete:
   - Nombres y apellidos.
   - Cédula de identidad.
   - Fecha de nacimiento y género.
   - Grupo sanguíneo.
   - Teléfono, correo y dirección.
   - Contacto de emergencia.
   - Alergias y notas médicas.
3. Guarde. El código de paciente se genera automáticamente.

### 5.2 Buscar y editar

1. Use el buscador por nombre, código, CI, teléfono o correo.
2. Filtre por estado si es necesario.
3. Pulse el botón de edición para actualizar los datos.
4. Guarde los cambios.

### 5.3 Consultar la ficha

La ficha muestra datos personales, alergias, próximas citas, total pagado e historial clínico. Desde ahí puede crear una cita o consultar los planes y recetas del paciente. No puede desactivar al paciente ni crear su acceso al portal.

## 6. Agenda

Ruta: **Clínica → Agenda** (`/agenda`).

### 6.1 Crear una cita

1. Pulse **Nueva cita**.
2. Seleccione paciente y doctor.
3. Indique fecha, hora y duración.
4. Escriba el motivo y las notas.
5. Guarde.

El sistema valida que el doctor tenga disponibilidad y que no exista otra cita en el mismo horario.

### 6.2 Confirmar asistencia o inasistencia

En cada tarjeta de cita **programada** o **confirmada** aparecen:

- **Asistió:** registra la atención y genera automáticamente la consulta clínica.
- **No asistió:** pide confirmación y libera el horario.

También puede hacerlo desde el detalle de la cita, junto con **Confirmar cita** y **Cancelar cita**.

> Si el paciente llegó, use **Asistió**. No es necesario reagendar la cita para confirmar la atención.

### 6.3 Reagendar

1. Abra el detalle de la cita.
2. Pulse **Editar**.
3. Cambie fecha, hora, doctor o duración.
4. Guarde.

### 6.4 Cancelar

Abra el detalle, pulse **Cancelar cita** y confirme. El horario queda libre y la acción se registra en auditoría.

### 6.5 Filtrar la agenda

Puede filtrar por doctor y por estado, y navegar entre semanas con las flechas.

## 7. Consultas (solo lectura)

Ruta: **Clínica → Consultas** (`/consultas`).

Puede buscar por código, paciente, motivo o diagnóstico, y filtrar por doctor y fechas. Abra una consulta para consultar el detalle clínico. No puede editarla, cerrarla ni modificar el odontograma.

## 8. Planes de tratamiento y recetas (solo lectura)

- **Planes de tratamiento** (`/planes-tratamiento`): consulte el estado, los procedimientos y el avance.
- **Recetas** (`/recetas`): consulte el detalle y use **Imprimir** cuando el paciente la necesite.

No puede crear, editar ni cancelar planes, ni emitir recetas.

## 9. Catálogo de tratamientos (solo lectura)

Ruta: **Clínica → Catálogo de tratamientos** (`/tratamientos`).

Puede consultar nombres, precios y duración de los tratamientos. No puede crear ni modificar el catálogo.

## 10. Inventario (solo lectura)

Ruta: **Operaciones → Inventario** (`/inventario`).

Puede consultar productos, stock, stock mínimo y movimientos. No puede crear productos, ajustar stock, ni administrar proveedores o categorías.

## 11. Pagos

Ruta: **Operaciones → Pagos** (`/pagos`).

### 11.1 Registrar un pago

1. Pulse **Registrar pago**.
2. Seleccione el paciente (opcional) y el tipo de pago.
3. Indique monto, moneda y método:
   - Efectivo.
   - Transferencia.
   - Tarjeta.
   - Pago QR.
4. Defina el estado.
5. Guarde.

Si el estado es **Pagado**, el sistema emite el recibo automáticamente. Si el método es **QR**, se genera el código y la referencia para mostrárselo al paciente.

### 11.2 Planes de pago

1. Abra **Planes de pago**.
2. Cree un plan con concepto, total y número de cuotas.
3. Consulte vencimientos y saldos.
4. Para cobrar una cuota, abra el plan y use la acción de pago.

### 11.3 Cambiar el estado de un pago

La secretaría **no** puede cambiar el estado de un pago ni anularlo. Si un pago requiere corrección, solicítelo al encargado o al administrador.

## 12. Ventas de farmacia (solo lectura)

Ruta: **Operaciones → Ventas de farmacia** (`/ventas-farmacia`).

Puede consultar las ventas, buscar por número o paciente y abrir el detalle para ver los productos y el comprobante. El botón **Nueva venta** no aparece y no puede anular ventas.

Si un paciente necesita comprar un medicamento, derívelo al **Encargado de farmacia**.

## 13. Reportes y especialidades (solo lectura)

- **Reportes** (`/reportes`): consulte indicadores por rango de fechas, exporte CSV o imprima.
- **Especialidades y horarios** (`/admin/especialidades`): consulte especialidades, doctores y horarios. No puede modificarlos.

## 14. Configuración personal

En el menú de usuario puede editar su perfil, cambiar su contraseña y ajustar el tema, el tamaño de letra y el contraste.

## 15. Flujo diario recomendado

1. Revise la agenda del día.
2. Confirme las citas programadas.
3. Al llegar el paciente, use **Asistió** para generar la consulta.
4. Si no llega, use **No asistió** y libere el horario.
5. Registre los pagos y entregue el comprobante.
6. Al final del día, revise pagos pendientes y citas de la siguiente jornada.

## 16. Resolución de problemas

| Situación | Qué hacer |
| --- | --- |
| No aparece **Nueva venta** en farmacia | Es correcto: la secretaría no vende. Derive al encargado de farmacia. |
| No puedo cambiar el estado de un pago | La secretaría solo registra pagos; el cambio de estado requiere encargado o administrador. |
| No puedo anular una venta | La anulación está reservada al encargado de farmacia y al administrador. |
| No puedo editar una consulta | La secretaría solo consulta información clínica. |
| No puedo desactivar un paciente | Esa acción requiere permisos de administración. |
| No puedo crear el acceso al portal | Esa acción corresponde a administración o encargado. |
| No puedo guardar una cita | Verifique disponibilidad del doctor y choques de horario. |
| Un paciente no llega | Use **No asistió**; no reagende la cita para registrar la inasistencia. |
