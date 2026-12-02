# Manuales de uso · Clínica Odontológica

Manuales prácticos del sistema, organizados por el rol con el que inicia sesión cada usuario. Cada manual describe únicamente las pantallas, acciones y restricciones que corresponden a ese rol.

## Índice de manuales

| Rol | Manual | Correo de demostración |
| --- | --- | --- |
| Administrador del sistema | [Administrador](administrador.md) | `admin@clinica.test` |
| Encargado | [Encargado](encargado.md) | `encargado@clinica.test` |
| Doctor | [Doctor](doctor.md) | `doctor@clinica.test` |
| Secretaría | [Secretaría](secretaria.md) | `secretaria@clinica.test` |
| Encargado de farmacia (farmacéutico/a) | [Encargado de farmacia](encargado-farmacia.md) | `farmacia@clinica.test` |
| Paciente | [Paciente](paciente.md) | `paciente@clinica.test` |

Todos los usuarios de demostración usan la contraseña `password`.

> Los usuarios de demostración son solo para pruebas y capacitación. En producción se deben crear cuentas reales, con contraseñas seguras y el rol mínimo necesario.

## Puesta en marcha (entorno local)

Requisitos: PHP, Composer, Node.js, pnpm y PostgreSQL.

```bash
composer install
pnpm install
cp .env.example .env        # si todavía no existe .env
php artisan key:generate
php artisan migrate --seed
pnpm build                  # o pnpm dev para desarrollo
php artisan serve
```

Luego abra `http://127.0.0.1:8000` e inicie sesión con el correo y la contraseña del rol que quiera probar.

## Matriz de acceso por rol

Leyenda: **Sí** = acceso completo según las acciones permitidas · **Ver** = solo consulta · **Parcial** = acceso limitado · **No** = sin acceso.

| Módulo | Administrador | Encargado | Secretaría | Doctor | Enc. farmacia | Paciente |
| --- | --- | --- | --- | --- | --- | --- |
| Panel | Sí | Sí | Sí | Sí | Sí | No (usa el portal) |
| Pacientes | Sí | Sí | Sí, sin desactivar | Ver y editar | No | Solo su ficha en el portal |
| Agenda | Sí | Sí | Sí | Solo sus citas | No | Solo consulta en el portal |
| Consultas | Sí | Sí | Ver | Sí | No | Solo consulta en el portal |
| Odontograma | Sí | Sí | No | Sí | No | No |
| Planes de tratamiento | Ver y gestionar, sin crear | No | Ver | Sí | No | Solo consulta en el portal |
| Catálogo de tratamientos | Ver, editar y desactivar, sin crear | Sí | Ver | Ver | No | No |
| Recetas | Ver e imprimir | No | Ver e imprimir | Sí | No | Solo consulta en el portal |
| Inventario | Sí | Sí | Ver | No | Sí | No |
| Pagos | Sí | Sí | Crear pagos y planes | No | Solo pagos de farmacia | Solo consulta en el portal |
| Ventas de farmacia | Ver y anular, sin vender | No | Ver, sin vender | No | Sí | No |
| Reportes | Sí | Sí | Ver | Ver | No | No |
| Auditoría | Sí | Sí | No | No | No | No |
| Usuarios | Sí | Sí | No | No | No | No |
| Roles y permisos | Sí | No | No | No | No | No |
| Menú dinámico | Sí | Sí | No | No | No | No |
| Especialidades y horarios | Sí | Sí | Ver | Ver | No | No |
| Configuración personal | Sí | Sí | Sí | Sí | Sí | Sí |

## Convenciones de la interfaz

- **Menú lateral:** muestra solo los módulos habilitados para el rol. Si un módulo no aparece, el rol no tiene permiso para verlo.
- **Encabezado de página:** contiene el título, una descripción breve y los botones de acción principales.
- **Filtros:** se aplican con el botón **Buscar**. El botón **Limpiar** restablece los filtros.
- **Notificaciones:** los mensajes de éxito o error aparecen como aviso emergente después de cada operación.
- **Estados:** se muestran con etiquetas de color. Los estados clínicos y financieros solo cambian mediante las acciones permitidas; no se editan escribiendo directamente.
- **Auditoría:** las acciones importantes (crear, editar, cambiar estado, anular, imprimir) quedan registradas con el usuario y la fecha.
- **Configuración personal:** el icono de usuario permite editar el perfil, cambiar la contraseña y ajustar el tema, el tamaño de letra y el contraste.

## Seguridad y buenas prácticas

1. No comparta contraseñas ni use la misma clave en varios sistemas.
2. Cierre sesión al terminar, especialmente en equipos compartidos de recepción o farmacia.
3. Verifique siempre el paciente y el monto antes de confirmar un pago o una venta.
4. No anule pagos, ventas o citas sin una razón registrada; la anulación queda auditada.
5. Mantenga los datos clínicos del paciente actualizados: alergias, antecedentes y contacto de emergencia.
6. Reporte al administrador cualquier acceso o movimiento que no reconozca.

## Relación con los diagramas

Los diagramas de colaboración de los casos de uso CU1–CU8 están en [`docs/diagramas-colaboracion`](../diagramas-colaboracion/README.md). Los manuales y los diagramas describen el mismo sistema y se actualizan juntos cuando cambian los roles o los flujos.
