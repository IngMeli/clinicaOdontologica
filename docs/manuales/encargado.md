# Manual del Encargado

## 1. ¿Para qué sirve este manual?

Este manual describe el uso del sistema con el rol **Encargado**. El encargado supervisa la operación diaria de la clínica: personal, pacientes, agenda, consultas, catálogo de tratamientos, inventario, pagos, reportes y auditoría.

Credenciales de demostración:

- Usuario: `encargado@clinica.test`
- Contraseña: `password`

## 2. Alcance del rol

El encargado puede:

- Administrar usuarios (crear, editar, activar y desactivar).
- Gestionar el menú dinámico.
- Gestionar especialidades y horarios.
- Gestionar pacientes, agenda, consultas y odontograma.
- Crear, editar y desactivar tratamientos del catálogo.
- Gestionar inventario, pagos y reportes.
- Consultar y imprimir la auditoría.

Restricciones importantes:

- **No administra roles ni permisos.** Esa función es exclusiva del administrador.
- **No accede a planes de tratamiento ni a recetas.**
- **No accede al módulo de farmacia.**
- **No administra la matriz de roles ni permisos**; solo asigna roles existentes al crear o editar usuarios.

## 3. Inicio de sesión

1. Abra la URL del sistema.
2. Escriba su correo y contraseña.
3. Pulse **Iniciar sesión**.

Al ingresar verá el **Panel** con los indicadores generales de la clínica.

## 4. Panel de control

El panel resume:

- Pacientes registrados.
- Citas de hoy y pendientes.
- Ingresos del mes y pagos pendientes.
- Productos con stock bajo.
- Planes de tratamiento activos (solo como indicador; el encargado no gestiona planes).
- Visitas y actividad de sesión.

## 5. Usuarios

Ruta: **Administración → Usuarios** (`/admin/usuarios`).

### 5.1 Crear un usuario

1. Pulse **Nuevo usuario**.
2. Complete nombre, correo, teléfono, contraseña y confirmación.
3. Marque el rol correspondiente.
4. Si el rol es **Doctor**, indique especialidad y licencia.
5. Si el rol es **Paciente**, complete los datos de la ficha clínica.
6. Pulse **Guardar**.

### 5.2 Editar y controlar el acceso

1. Busque al usuario por nombre, correo o teléfono.
2. Pulse editar.
3. Actualice datos, roles o contraseña.
4. Use **Cuenta activa** para habilitar o bloquear el inicio de sesión.
5. Guarde.

Buenas prácticas:

- Asigne solo el rol necesario.
- Desactive cuentas del personal que ya no trabaja en la clínica.
- No comparta cuentas.

## 6. Menú dinámico

Ruta: **Administración → Menú** (`/admin/menu`).

Permite crear, editar, ordenar, activar, desactivar o eliminar elementos del menú lateral, y asociar cada elemento a un permiso. Si un usuario no tiene el permiso, el elemento no se muestra.

## 7. Especialidades y horarios

Ruta: **Administración → Especialidades y horarios** (`/admin/especialidades`).

### 7.1 Especialidades

1. Cree o edite una especialidad con nombre, descripción y color.
2. Active o desactive la especialidad según corresponda.

### 7.2 Horarios

1. Seleccione el doctor.
2. Elija el día de la semana.
3. Defina hora de inicio y fin.
4. Guarde el turno.

El sistema rechaza horarios solapados. La agenda utiliza estos turnos para validar las citas.

## 8. Pacientes

Ruta: **Clínica → Pacientes** (`/pacientes`).

### 8.1 Registrar un paciente

1. Pulse **Nuevo paciente**.
2. Complete datos personales, contacto, contacto de emergencia, alergias y notas médicas.
3. Guarde. El código se genera automáticamente.

### 8.2 Gestionar la ficha

Desde la ficha puede:

- Consultar el historial clínico.
- Crear una cita.
- Editar los datos.
- Desactivar o reactivar al paciente.
- Crear o administrar el acceso al portal del paciente.

### 8.3 Acceso al portal

En la tarjeta **Acceso al portal**:

1. Pulse **Crear acceso**.
2. Indique correo y contraseña.
3. El sistema crea una cuenta con rol **Paciente** vinculada a la ficha.

También puede restablecer la contraseña y activar o desactivar el acceso.

## 9. Agenda

Ruta: **Clínica → Agenda** (`/agenda`).

### 9.1 Crear una cita

1. Pulse **Nueva cita**.
2. Seleccione paciente, doctor, fecha, hora y duración.
3. Escriba motivo y notas.
4. Guarde.

El sistema valida disponibilidad y choques de horario.

### 9.2 Confirmar asistencia

En las citas programadas o confirmadas aparecen los botones:

- **Asistió:** marca la cita como atendida y genera la consulta automáticamente.
- **No asistió:** pide confirmación y registra la inasistencia.

Desde el detalle también puede **Confirmar cita** o **Cancelar cita**.

### 9.3 Reagendar

Abra el detalle y pulse **Editar** para cambiar fecha, hora, doctor o duración. Guarde los cambios.

## 10. Consultas y odontograma

Ruta: **Clínica → Consultas** (`/consultas`).

La lista permite buscar por código, paciente, motivo o diagnóstico, y filtrar por doctor y fechas.

Para atender:

1. Marque la cita como **Asistió**; la consulta se genera automáticamente.
2. Abra la consulta.
3. Registre motivo, diagnóstico, notas y evolución.
4. Guarde.
5. Registre hallazgos en el odontograma.
6. Pulse **Cerrar consulta** al terminar.

La consulta cerrada no se puede editar. El odontograma conserva el historial por paciente.

## 11. Catálogo de tratamientos

Ruta: **Clínica → Catálogo de tratamientos** (`/tratamientos`).

El encargado puede:

- Crear un tratamiento con código, nombre, descripción, precio y duración.
- Editar tratamientos existentes.
- Activar o desactivar tratamientos.

Los tratamientos activos aparecen en los planes que crea el doctor.

## 12. Inventario

Ruta: **Operaciones → Inventario** (`/inventario`).

### 12.1 Productos

1. Pulse **Nuevo producto**.
2. Complete SKU, nombre, categoría, unidad, stock mínimo, precio y stock inicial.
3. Guarde.

Para un producto existente puede editar datos, registrar **Stock** o activarlo/desactivarlo.

### 12.2 Movimientos de stock

1. Abra **Stock** en el producto.
2. Seleccione el tipo de movimiento (compra, salida, ajuste).
3. Indique cantidad, lote, vencimiento, costo, proveedor y motivo.
4. Guarde.

El sistema no permite stock negativo y descuenta por lotes según vencimiento.

### 12.3 Proveedores, categorías y movimientos

- **Proveedores:** crear, editar, activar o desactivar.
- **Categorías:** crear, editar o eliminar.
- **Movimientos:** consultar el historial con filtros por producto y tipo.

## 13. Pagos

Ruta: **Operaciones → Pagos** (`/pagos`).

### 13.1 Registrar un pago

1. Pulse **Registrar pago**.
2. Seleccione paciente (opcional), tipo, monto, moneda y método.
3. Defina el estado.
4. Guarde.

Si el estado es **Pagado**, se emite el recibo automáticamente. Si el método es QR, se genera el código y la referencia.

### 13.2 Cambiar estado

Abra el pago y use **Cambiar estado**. Al pasar a **Pagado** se emite el recibo; al anular o reembolsar, el recibo se actualiza.

### 13.3 Planes de pago

Cree planes con total y número de cuotas, consulte vencimientos, pague cuotas y cancele planes cuando corresponda.

## 14. Reportes

Ruta: **Análisis → Reportes** (`/reportes`).

1. Seleccione el rango de fechas.
2. Pulse **Actualizar**.
3. Revise los indicadores y gráficos.
4. Use **Exportar CSV** o **Imprimir**.

## 15. Auditoría

Ruta: **Análisis → Auditoría** (`/auditoria`).

Puede consultar intentos de sesión, accesos, bitácora de acciones y recursos más usados. Use **Imprimir todo** para generar el reporte completo.

## 16. Configuración personal

En el menú de usuario puede editar su perfil, cambiar su contraseña y ajustar tema, tamaño de letra y contraste.

## 17. Resolución de problemas

| Situación | Qué hacer |
| --- | --- |
| No veo Roles y permisos | Es exclusivo del administrador. |
| No veo Planes de tratamiento ni Recetas | El rol encargado no tiene acceso a esos módulos. |
| No veo Ventas de farmacia | El módulo está reservado al encargado de farmacia y al administrador. |
| No puedo guardar un horario | Verifique que no se solape con otro turno del mismo doctor. |
| No puedo marcar una cita como atendida | Solo desde programada o confirmada. |
| No puedo dejar stock negativo | El sistema bloquea salidas mayores al stock disponible. |
| Un pago no tiene recibo | El recibo se emite solo al estado **Pagado**. |
