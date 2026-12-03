# Manual del Doctor

## 1. ¿Para qué sirve este manual?

Este manual describe el uso del sistema con el rol **Doctor**. El doctor trabaja con su agenda, registra la atención clínica, administra el odontograma, crea planes de tratamiento y emite recetas.

Credenciales de demostración:

- Usuario: `doctor@clinica.test` o `doctor2@clinica.test`
- Contraseña: `password`

## 2. Alcance del rol

El doctor puede:

- Consultar su agenda y crear o editar sus propias citas.
- Confirmar asistencia o inasistencia de sus pacientes.
- Consultar pacientes y actualizar sus datos.
- Crear y editar consultas, y cerrar la atención.
- Gestionar el odontograma.
- Crear y gestionar planes de tratamiento.
- Emitir recetas e imprimirlas.
- Ver reportes y el catálogo de especialidades.
- Editar su perfil, contraseña y apariencia.

Restricciones importantes:

- Solo ve las citas del doctor con el que está vinculada su cuenta.
- No elimina pacientes ni citas.
- No gestiona usuarios, roles, menú ni especialidades.
- No accede a inventario, pagos ni farmacia.
- No puede modificar una consulta cerrada.

## 3. Inicio de sesión

1. Abra la URL del sistema.
2. Escriba su correo y contraseña.
3. Pulse **Iniciar sesión**.

El sistema lo lleva al **Panel** general. La agenda y las consultas se filtran automáticamente por su usuario de doctor.

## 4. Panel de control

El panel muestra indicadores generales de la clínica, como pacientes, citas de hoy, ingresos del mes, pagos pendientes y stock bajo. Aunque el doctor no gestiona pagos ni inventario, puede usar estos datos como contexto.

## 5. Agenda personal

Ruta: **Clínica → Agenda** (`/agenda`).

La agenda muestra la semana y solo las citas del doctor correspondiente. Puede navegar entre semanas y filtrar por estado.

### 5.1 Crear una cita

1. Pulse **Nueva cita**.
2. Seleccione el paciente.
3. El doctor se asigna automáticamente según su cuenta.
4. Indique fecha, hora y duración.
5. Escriba motivo y notas.
6. Guarde.

El sistema valida que el horario esté dentro de su disponibilidad y que no se cruce con otra cita.

### 5.2 Confirmar asistencia o inasistencia

En las citas **programadas** o **confirmadas** aparecen los botones:

- **Asistió:** marca la cita como atendida y crea la consulta clínica automáticamente.
- **No asistió:** pide confirmación y registra la inasistencia.

También puede hacerlo desde el detalle de la cita, en **Acciones de estado**:

- **Asistió**
- **Confirmar cita**
- **No asistió**
- **Cancelar cita**

Una cita atendida ya no admite más cambios de estado.

### 5.3 Reagendar

Abra el detalle y pulse **Editar**. Cambie fecha, hora o duración y guarde. El sistema vuelve a validar disponibilidad y choques.

## 6. Pacientes

Ruta: **Clínica → Pacientes** (`/pacientes`).

El doctor puede consultar la lista y abrir la ficha de cualquier paciente. Desde la ficha puede:

- Revisar datos personales, alergias, contacto de emergencia e historial clínico.
- Editar los datos del paciente.
- Crear una cita.
- Crear un plan de tratamiento.
- Emitir una receta.

No puede desactivar pacientes; esa acción corresponde a administración o secretaría con permiso.

## 7. Consultas

Ruta: **Clínica → Consultas** (`/consultas`).

La lista permite buscar por código, paciente, motivo o diagnóstico, y filtrar por doctor y fechas. No muestra una columna de estado: las consultas listadas corresponden a atenciones registradas.

### 7.1 Iniciar la consulta

La forma recomendada es marcar la cita como **Asistió** desde la agenda o el detalle. El sistema crea la consulta automáticamente y muestra su código.

Si la cita ya está atendida y aún no tiene consulta, el detalle de la cita muestra **Iniciar consulta**.

### 7.2 Registrar la atención

1. Abra la consulta.
2. Complete motivo, diagnóstico, notas y evolución.
3. Guarde los cambios.
4. Registre los hallazgos en el odontograma.
5. Al terminar, pulse **Cerrar consulta** y confirme.

La consulta cerrada queda bloqueada y no se puede editar. El historial se conserva para el paciente.

## 8. Odontograma

El odontograma está dentro de la consulta. Permite registrar por pieza dental:

- Superficie o zona: oclusal, mesial, distal, vestibular o lingual.
- Condición hallada (caries, obturación, corona, endodoncia, ausencia, sano, etc.).
- Observaciones.

### 8.1 Registrar hallazgos

1. Abra la consulta del paciente.
2. En la tarjeta **Odontograma**, elija una condición en la paleta superior. Las condiciones más usadas están visibles y el resto en **Más condiciones…**.
3. Haga clic en una o varias superficies de las piezas afectadas. Los cambios pendientes se marcan con un borde resaltado.
4. Si necesita corregir, vuelva a hacer clic con la misma condición sobre la superficie o use **Descartar**.
5. Escriba una nota opcional y pulse **Guardar nuevo registro de odontograma**.

Cada guardado conserva el registro anterior y queda asociado a la consulta y al usuario que lo registró. La consulta cerrada queda bloqueada y no permite modificar el odontograma.

### 8.2 Consultar e imprimir

- La tarjeta muestra el estado más reciente por pieza y superficie, además del historial reciente.
- Use **Imprimir historial** para generar el odontograma y el historial clínico del paciente.
- La dentición temporal es opcional y se muestra con el botón **Mostrar dentición temporal**.

### 8.3 Expediente y Odontograma Digital

Ruta: **Odontograma digital** en el panel o desde la pestaña **Odontograma** de la ficha del paciente.

- Permite seleccionar cualquier paciente y revisar su odontograma consolidado.
- Muestra el historial acumulado con fecha, pieza, superficie, condición, notas y usuario que registró cada hallazgo.
- El botón **Imprimir historial** genera una hoja A4 horizontal con los datos del paciente, el odontograma y el historial completo.
- Esta vista es de consulta: los nuevos hallazgos se registran desde una consulta abierta del paciente.

## 9. Planes de tratamiento

Ruta: **Clínica → Planes de tratamiento** (`/planes-tratamiento`).

### 9.1 Crear un plan

1. Pulse **Nuevo plan**.
2. Seleccione el paciente y escriba las notas o el objetivo del plan.
3. Guarde el plan en estado **Borrador**.
4. Abra el detalle y agregue los procedimientos:
    - Tratamiento del catálogo.
    - Pieza dental, si corresponde.
    - Cantidad, precio y descuento.
5. Revise el total.

### 9.2 Aprobar e iniciar

1. Con al menos un procedimiento, pulse **Aprobar plan**.
2. Cuando comience la atención, pulse **Iniciar tratamiento**.
3. Registre el avance de cada procedimiento (pendiente, en progreso o completado).
4. Al terminar todos los procedimientos, pulse **Marcar como completado**.

También puede **Cancelar plan** mientras esté en borrador, aprobado o en progreso. Un plan completado o cancelado ya no admite cambios.

### 9.3 Reglas importantes

- Solo se editan procedimientos mientras el plan está en borrador.
- El plan debe tener al menos un procedimiento para aprobarse.
- El avance se registra por procedimiento, no solo por el plan completo.

## 10. Recetas

Ruta: **Clínica → Recetas** (`/recetas`).

### 10.1 Emitir una receta

1. Pulse **Nueva receta**.
2. Seleccione el paciente.
3. Agregue los medicamentos:
    - Nombre o presentación.
    - Dosis.
    - Frecuencia.
    - Duración.
    - Indicaciones.
4. Guarde. El código se genera automáticamente.

### 10.2 Consultar e imprimir

En la lista puede buscar por código, paciente o medicamento. Abra una receta para ver el detalle y pulse **Imprimir** para generar la versión imprimible.

## 11. Catálogo, reportes y especialidades

- **Catálogo de tratamientos** (`/tratamientos`): solo consulta de nombres, precios y duración; no puede crear ni modificar tratamientos.
- **Reportes** (`/reportes`): el doctor puede consultar los indicadores por rango de fechas, exportar CSV e imprimir.
- **Especialidades y horarios** (`/admin/especialidades`): solo consulta; no puede crear ni modificar especialidades u horarios.

## 12. Configuración personal

En el menú de usuario:

- **Perfil:** actualice su nombre y correo.
- **Seguridad:** cambie su contraseña.
- **Apariencia:** ajuste tema, tamaño de letra y contraste.

## 13. Resolución de problemas

| Situación                             | Qué hacer                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------ |
| No veo citas de otro doctor           | La agenda del doctor solo muestra sus propias citas.                                       |
| No puedo crear una cita en un horario | Verifique su disponibilidad y que no tenga otra cita en ese horario.                       |
| No puedo editar una consulta          | La consulta ya está cerrada; el historial es inmutable.                                    |
| No puedo editar un plan               | El plan ya fue aprobado, iniciado, completado o cancelado; solo se edita en borrador.      |
| No puedo agregar procedimientos       | El plan no está en borrador.                                                               |
| No aparece el botón de receta         | Verifique que su rol tenga el permiso de emisión y que esté en la ficha o módulo correcto. |
| No puedo marcar asistencia            | La cita ya está atendida, cancelada o marcada como no asistió.                             |
| El paciente no aparece en la agenda   | Confirme que la cita esté en la semana consultada y asignada a su usuario.                 |
