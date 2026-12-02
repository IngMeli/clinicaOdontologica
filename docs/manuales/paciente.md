# Manual del Paciente (Portal)

## 1. ¿Para qué sirve este manual?

Este manual describe el uso del **Portal del Paciente**. Desde el portal, el paciente consulta su información clínica, sus citas, sus pagos y sus recetas. No es un sistema de autogestión completa: la clínica sigue registrando las citas y las atenciones.

Credenciales de demostración:

- Usuario: `paciente@clinica.test`
- Contraseña: `password`

## 2. Alcance del rol

El paciente puede:

- Consultar su resumen general.
- Ver su historial de consultas y planes de tratamiento.
- Consultar sus citas próximas e históricas.
- Ver sus pagos, cuotas pendientes, códigos QR y recibos.
- Consultar e imprimir sus recetas.
- Editar su perfil, cambiar su contraseña y ajustar la apariencia.

Restricciones:

- Solo ve **su propia** información.
- No puede agendar, reagendar ni cancelar citas desde el portal.
- No puede modificar consultas, diagnósticos, planes ni recetas.
- No puede registrar pagos ni modificar montos.
- Si no tiene una cuenta de portal, debe solicitarla en recepción.

## 3. Acceso al portal

La cuenta del portal es creada por la clínica y queda vinculada a la ficha del paciente. Para ingresar:

1. Abra la URL del sistema.
2. Escriba el correo registrado y la contraseña.
3. Pulse **Iniciar sesión**.

Al ser un usuario con rol **Paciente**, el sistema lo lleva directamente al portal, no al panel administrativo.

Si olvidó su contraseña, solicite el restablecimiento en recepción. La clínica puede generar una nueva contraseña desde la ficha del paciente.

## 4. Mi resumen

Ruta: **Portal del paciente → Mi resumen** (`/portal`).

Muestra:

- Su nombre y código de paciente.
- Su próxima cita: fecha, hora, doctor y especialidad.
- Su plan de tratamiento activo y el avance de los procedimientos.
- Sus cuotas pendientes y vencimientos.
- Sus recetas recientes.

Desde aquí puede ir a **Mis citas**, **Mis pagos** o **Mis recetas**.

## 5. Mi historial

Ruta: **Portal del paciente → Mi historial** (`/portal/historial`).

Muestra:

- **Consultas y diagnósticos:** fecha, doctor, motivo, diagnóstico y los hallazgos del odontograma.
- **Planes de tratamiento:** procedimientos, estado y avance.

La información es de solo lectura. Si detecta un error, comuníquese con la clínica.

## 6. Mis citas

Ruta: **Portal del paciente → Mis citas** (`/portal/citas`).

Se divide en:

- **Próximas citas:** fecha, hora, doctor, especialidad, estado y motivo.
- **Historial de citas:** atenciones anteriores, canceladas o no asistidas.

Los estados posibles son:

- **Programada:** la cita está agendada.
- **Confirmada:** la clínica confirmó la asistencia.
- **Atendida:** el paciente asistió y se generó la consulta.
- **Cancelada:** la cita fue cancelada.
- **No asistió:** el paciente no llegó.

El portal no permite agendar ni cancelar. Para cambios, contacte a recepción.

## 7. Mis pagos

Ruta: **Portal del paciente → Mis pagos** (`/portal/pagos`).

### 7.1 Planes y cuotas

Se muestran los planes de pago con sus cuotas, montos, vencimientos y estado. Las cuotas pendientes aparecen en el resumen y en el detalle del plan.

### 7.2 Pagos QR pendientes

Si un pago está pendiente y tiene un código QR, el portal muestra:

- El código QR.
- La referencia del pago.
- El monto.

El paciente escanea el código con la aplicación bancaria o billetera compatible y completa el pago. La pasarela del proyecto es simulada: la confirmación final la realiza la clínica.

> Importante: escanear el QR no marca el pago como confirmado automáticamente. La clínica verifica el cobro y actualiza el estado. Conserve el comprobante de su banco.

### 7.3 Pagos registrados

La tabla muestra:

- Referencia.
- Fecha.
- Método.
- Monto.
- Estado.
- Número de recibo.

Si un pago aparece como pendiente después de haberlo realizado, comuníquese con la clínica y presente su comprobante.

## 8. Mis recetas

Ruta: **Portal del paciente → Mis recetas** (`/portal/recetas`).

Muestra las recetas emitidas por sus doctores, con:

- Código y fecha.
- Doctor.
- Medicamentos.
- Dosis, frecuencia, duración e indicaciones.

Puede consultar el detalle. Para imprimir una receta, solicítela en la clínica si el botón de impresión no está disponible en su portal.

## 9. Mi perfil y seguridad

En el menú de usuario:

- **Perfil:** actualice su nombre y correo.
- **Seguridad:** cambie su contraseña.
- **Apariencia:** elija tema claro u oscuro, tamaño de letra y alto contraste.

Si cambia su correo, avise a la clínica para mantener actualizados sus datos de contacto.

## 10. Preguntas frecuentes

| Pregunta | Respuesta |
| --- | --- |
| ¿Puedo agendar una cita desde el portal? | No. Las citas las agenda la clínica; solicítelas en recepción. |
| ¿Puedo cancelar una cita? | No desde el portal. Comunique la cancelación a recepción. |
| ¿Por qué no veo mi historial? | Verifique que la clínica haya vinculado su cuenta a su ficha de paciente. |
| ¿Por qué un pago sigue pendiente? | La clínica debe confirmar el cobro; el QR por sí solo no cambia el estado. |
| ¿Puedo cambiar mi diagnóstico o receta? | No. Solo el personal clínico autorizado puede hacerlo. |
| ¿Qué hago si no puedo iniciar sesión? | Solicite el restablecimiento de contraseña en recepción. |
| ¿Mis datos están protegidos? | Solo usted y el personal autorizado de la clínica pueden acceder a su información. |
