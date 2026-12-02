# Diagramas de colaboración · Clínica Odontológica

Diagramas UML de colaboración (communication diagrams) elaborados a partir de los casos de uso aprobados CU1–CU8 y de la arquitectura real del sistema:

- **Presentación:** Inertia + React.
- **Control:** controladores de Laravel.
- **Dominio:** servicios de aplicación (`app/Services`).
- **Persistencia:** modelos Eloquent sobre PostgreSQL.
- **Seguridad:** Fortify, Spatie Permission y `AuditLogger`.

## Vista general

![Diagrama general de colaboración](00-general.png)

> El diagrama general muestra cómo los actores colaboran con la interfaz web, los módulos de control y la base de datos. Los mensajes `CUx.y` remiten al diagrama detallado de cada caso de uso.

## CU1 · Gestión de Usuarios

Actores: Encargado / Administrador.  
Incluye usuarios, roles, permisos y menú dinámico.

![CU1](CU1-usuarios.png)

## CU2 · Gestión de Especialidades y Horarios

Actores: Encargado / Administrador.  
Incluye especialidades, doctores y turnos de atención.

![CU2](CU2-especialidades-horarios.png)

## CU3 · Gestión de Consulta Odontológica

Actores: Doctor / Secretaría.  
Incluye cita atendida, consulta, diagnóstico, cierre y odontograma digital.

![CU3](CU3-consulta-odontograma.png)

## CU4 · Gestión de Planes de Tratamiento

Actores: Doctor.  
Incluye plan de tratamiento, procedimientos, avances, historial y recetas.

![CU4](CU4-planes-tratamiento.png)

## CU5 · Gestión de Inventario

Actores: Encargado / Secretaría.  
Incluye productos, proveedores, lotes, compras, ajustes, movimientos y dispensación/venta de farmacia.

![CU5](CU5-inventario-farmacia.png)

## CU6 · Gestión de Pagos QR

Actores: Secretaría / Paciente.  
Incluye pagos de tratamientos, cuotas, ventas de farmacia, pasarela QR simulada y comprobantes/recibos.

![CU6](CU6-pagos-qr.png)

## CU7 · Indicadores de Gestión y Auditoría

Actores: Encargado / Administrador.  
Incluye panel de indicadores, accesos, intentos de login, visitas y bitácora de acciones.

![CU7](CU7-indicadores-auditoria.png)

## CU8 · Reportes y Estadísticas

Actores: Encargado / Administrador.  
Incluye reportes por rango de fechas, métricas agregadas y series para gráficos.

![CU8](CU8-reportes-estadisticas.png)

## Convenciones del diagrama

- **Actor:** rol que inicia el caso de uso.
- **Boundary:** pantalla o interfaz Inertia que recibe la acción.
- **Control:** controlador o servicio que coordina la operación.
- **Database:** entidad o tabla persistente.
- Las flechas continuas representan mensajes síncronos; las discontinuas, respuestas o retornos.
- Los números indican el orden de los mensajes dentro del escenario principal.

## Archivos y regeneración

Cada diagrama está disponible en tres formatos:

| Archivo | Uso |
| --- | --- |
| `.puml` | Fuente editable de PlantUML |
| `.svg` | Imagen vectorial para informes |
| `.png` | Imagen raster para pegar en Word/PowerPoint |

Para regenerar las imágenes:

```bash
python3 docs/diagramas-colaboracion/render.py
```

El script usa el servidor público de PlantUML. También puedes abrir los `.puml` directamente con la extensión **PlantUML** de VS Code o IntelliJ.

## Nota de alcance

Los diagramas representan el **escenario principal** de cada caso de uso. Las validaciones de permisos, reglas de estado y auditoría se muestran de forma transversal para no saturar cada diagrama; el detalle de endpoints está en `routes/web.php` y en los controladores de `app/Http/Controllers`.
