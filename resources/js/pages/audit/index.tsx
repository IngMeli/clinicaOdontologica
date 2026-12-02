import { Head, Link } from '@inertiajs/react';
import {
    Activity,
    AlertTriangle,
    Clock,
    Globe2,
    ListChecks,
    Printer,
    ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDateTime } from '@/lib/format';
import type {
    AuditAccessLog,
    AuditActionLog,
    AuditCounterRow,
    AuditLoginAttempt,
    AuditTotals,
} from '@/types';

type Props = {
    totals: AuditTotals;
    loginAttempts: AuditLoginAttempt[];
    recentAccess: AuditAccessLog[];
    actionLog: AuditActionLog[];
    topResources: AuditCounterRow[];
    topPages: AuditCounterRow[];
};

function formatProperties(properties: Record<string, unknown>): string {
    const entries = Object.entries(properties);

    if (entries.length === 0) {
        return '—';
    }

    return entries
        .map(([key, value]) => {
            const display =
                typeof value === 'string' ? value : JSON.stringify(value);

            return `${key}: ${display}`;
        })
        .join(', ');
}

export default function AuditIndex({
    totals,
    loginAttempts,
    recentAccess,
    actionLog,
    topResources,
    topPages,
}: Props) {
    return (
        <>
            <Head title="Auditoría" />

            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <PageHeader
                    eyebrow="Seguridad"
                    title="Auditoría y bitácora"
                    description="Inicios de sesión, accesos a recursos, acciones del sistema y contadores de visitas persistentes."
                    actions={
                        <Button asChild>
                            <Link href="/auditoria/imprimir" target="_blank">
                                <Printer className="size-4" />
                                Imprimir todo
                            </Link>
                        </Button>
                    }
                />

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <SummaryCard
                        icon={ShieldCheck}
                        label="Intentos de sesión"
                        value={String(totals.login_attempts)}
                        hint="Histórico completo"
                    />
                    <SummaryCard
                        icon={AlertTriangle}
                        label="Intentos fallidos"
                        value={String(totals.failed_attempts)}
                        hint="Credenciales rechazadas"
                    />
                    <SummaryCard
                        icon={Globe2}
                        label="IPs distintas"
                        value={String(totals.unique_ips)}
                        hint="Origen de los intentos"
                    />
                    <SummaryCard
                        icon={Activity}
                        label="Accesos auditados"
                        value={String(totals.access_logs)}
                        hint="Solicitudes registradas"
                    />
                    <SummaryCard
                        icon={ListChecks}
                        label="Acciones registradas"
                        value={String(totals.actions)}
                        hint="Bitácora del sistema"
                    />
                    <SummaryCard
                        icon={Clock}
                        label="Visitas acumuladas"
                        value={String(totals.page_visits)}
                        hint="Contador de páginas"
                    />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Intentos de inicio de sesión</CardTitle>
                        <CardDescription>
                            Últimos 30 movimientos. La versión imprimible
                            incluye todo el histórico.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b text-left text-xs text-muted-foreground">
                                <tr>
                                    <th className="py-2 pr-3">Fecha</th>
                                    <th className="py-2 pr-3">Correo</th>
                                    <th className="py-2 pr-3">Usuario</th>
                                    <th className="py-2 pr-3">IP</th>
                                    <th className="py-2 pr-3">Resultado</th>
                                    <th className="py-2">Detalle</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loginAttempts.map((attempt) => (
                                    <tr
                                        key={attempt.id}
                                        className="border-b border-border/60 last:border-0"
                                    >
                                        <td className="py-2 pr-3 whitespace-nowrap">
                                            {formatDateTime(attempt.created_at)}
                                        </td>
                                        <td className="py-2 pr-3">
                                            {attempt.email}
                                        </td>
                                        <td className="py-2 pr-3">
                                            {attempt.user?.name ?? '—'}
                                        </td>
                                        <td className="py-2 pr-3 font-mono text-xs">
                                            {attempt.ip_address ?? '—'}
                                        </td>
                                        <td className="py-2 pr-3">
                                            <Badge
                                                variant={
                                                    attempt.successful
                                                        ? 'secondary'
                                                        : 'destructive'
                                                }
                                            >
                                                {attempt.successful
                                                    ? 'Exitoso'
                                                    : 'Fallido'}
                                            </Badge>
                                        </td>
                                        <td className="py-2 text-xs text-muted-foreground">
                                            {attempt.failure_reason ?? '—'}
                                        </td>
                                    </tr>
                                ))}
                                {loginAttempts.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="py-6 text-center text-muted-foreground"
                                        >
                                            Sin intentos registrados.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Bitácora de acciones</CardTitle>
                        <CardDescription>
                            Últimos 30 cambios registrados por el sistema. La
                            versión imprimible incluye todo el histórico.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b text-left text-xs text-muted-foreground">
                                <tr>
                                    <th className="py-2 pr-3">Fecha</th>
                                    <th className="py-2 pr-3">Usuario</th>
                                    <th className="py-2 pr-3">Acción</th>
                                    <th className="py-2 pr-3">Entidad</th>
                                    <th className="py-2">Detalle</th>
                                </tr>
                            </thead>
                            <tbody>
                                {actionLog.map((entry) => (
                                    <tr
                                        key={entry.id}
                                        className="border-b border-border/60 last:border-0"
                                    >
                                        <td className="py-2 pr-3 whitespace-nowrap">
                                            {formatDateTime(entry.created_at)}
                                        </td>
                                        <td className="py-2 pr-3">
                                            {entry.causer?.name ?? 'Sistema'}
                                        </td>
                                        <td className="py-2 pr-3">
                                            {entry.description}
                                        </td>
                                        <td className="py-2 pr-3 font-mono text-xs">
                                            {entry.subject_type
                                                ? `${entry.subject_type} #${entry.subject_id}`
                                                : '—'}
                                        </td>
                                        <td className="max-w-72 truncate py-2 text-xs text-muted-foreground">
                                            {formatProperties(entry.properties)}
                                        </td>
                                    </tr>
                                ))}
                                {actionLog.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="py-6 text-center text-muted-foreground"
                                        >
                                            Sin acciones registradas.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>

                <div className="grid gap-4 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Recursos más accedidos</CardTitle>
                            <CardDescription>
                                Agrupado por nombre de ruta.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {topResources.map((row) => (
                                <div
                                    key={row.route_name}
                                    className="flex items-center justify-between gap-3 text-sm"
                                >
                                    <span className="truncate font-mono text-xs">
                                        {row.route_name}
                                    </span>
                                    <Badge variant="outline">
                                        {row.total} accesos
                                    </Badge>
                                </div>
                            ))}
                            {topResources.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    Sin datos disponibles.
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Páginas más visitadas</CardTitle>
                            <CardDescription>
                                Contador mantenido por trigger de PostgreSQL.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {topPages.map((row) => (
                                <div
                                    key={row.path}
                                    className="flex items-center justify-between gap-3 text-sm"
                                >
                                    <span className="truncate font-mono text-xs">
                                        {row.path}
                                    </span>
                                    <Badge variant="outline">
                                        {row.count} visitas
                                    </Badge>
                                </div>
                            ))}
                            {topPages.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    Sin visitas registradas.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Accesos recientes</CardTitle>
                        <CardDescription>
                            Últimas 20 solicitudes autenticadas. La versión
                            imprimible incluye todo el histórico.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b text-left text-xs text-muted-foreground">
                                <tr>
                                    <th className="py-2 pr-3">Fecha</th>
                                    <th className="py-2 pr-3">Usuario</th>
                                    <th className="py-2 pr-3">Método</th>
                                    <th className="py-2 pr-3">Ruta</th>
                                    <th className="py-2 pr-3">Estado</th>
                                    <th className="py-2">Duración</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentAccess.map((log) => (
                                    <tr
                                        key={log.id}
                                        className="border-b border-border/60 last:border-0"
                                    >
                                        <td className="py-2 pr-3 whitespace-nowrap">
                                            {formatDateTime(log.created_at)}
                                        </td>
                                        <td className="py-2 pr-3">
                                            {log.user?.name ?? 'Invitado'}
                                        </td>
                                        <td className="py-2 pr-3 font-mono text-xs">
                                            {log.method}
                                        </td>
                                        <td className="py-2 pr-3 font-mono text-xs">
                                            {log.path}
                                        </td>
                                        <td className="py-2 pr-3">
                                            <Badge
                                                variant={
                                                    log.status_code < 400
                                                        ? 'secondary'
                                                        : 'destructive'
                                                }
                                            >
                                                {log.status_code}
                                            </Badge>
                                        </td>
                                        <td className="py-2 text-xs text-muted-foreground">
                                            {log.duration_ms} ms
                                        </td>
                                    </tr>
                                ))}
                                {recentAccess.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="py-6 text-center text-muted-foreground"
                                        >
                                            Sin accesos auditados.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

function SummaryCard({
    icon: Icon,
    label,
    value,
    hint,
}: {
    icon: typeof Clock;
    label: string;
    value: string;
    hint: string;
}) {
    return (
        <Card>
            <CardHeader className="flex-row items-center justify-between pb-2">
                <CardDescription>{label}</CardDescription>
                <Icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <p className="text-2xl font-semibold">{value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
            </CardContent>
        </Card>
    );
}

AuditIndex.layout = {
    breadcrumbs: [
        {
            title: 'Auditoría',
            href: '/auditoria',
        },
    ],
};
