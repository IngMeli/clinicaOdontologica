import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Printer } from 'lucide-react';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/lib/format';
import type {
    AuditAccessLog,
    AuditActionLog,
    AuditCounterRow,
    AuditLoginAttempt,
    AuditTotals,
} from '@/types';

type Props = {
    generatedAt: string;
    totals: AuditTotals;
    loginAttempts: AuditLoginAttempt[];
    accessLogs: AuditAccessLog[];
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

export default function AuditPrint({
    generatedAt,
    totals,
    loginAttempts,
    accessLogs,
    actionLog,
    topResources,
    topPages,
}: Props) {
    useEffect(() => {
        const timer = window.setTimeout(() => window.print(), 300);

        return () => window.clearTimeout(timer);
    }, []);

    return (
        <>
            <Head title="Imprimir auditoría" />
            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    .audit-print,
                    .audit-print * { visibility: visible; }
                    .audit-print {
                        position: absolute;
                        inset: 0;
                        width: 100%;
                        padding: 0;
                        background: white;
                        color: black;
                    }
                    .no-print { display: none !important; }
                    .audit-table thead { display: table-header-group; }
                    .audit-table tr { break-inside: avoid; }
                    @page { size: A4 landscape; margin: 10mm; }
                }
            `}</style>

            <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="no-print flex flex-wrap justify-end gap-2">
                    <Button variant="outline" asChild>
                        <Link href="/auditoria">
                            <ArrowLeft className="size-4" />
                            Volver
                        </Link>
                    </Button>
                    <Button type="button" onClick={() => window.print()}>
                        <Printer className="size-4" />
                        Imprimir
                    </Button>
                </div>

                <div className="audit-print mx-auto w-full max-w-7xl space-y-6 border bg-white p-6 text-black">
                    <header className="flex items-start justify-between gap-6 border-b pb-4">
                        <div>
                            <p className="text-xl font-semibold">
                                Clínica Odontológica
                            </p>
                            <p className="text-sm text-gray-600">
                                Reporte completo de auditoría y bitácora
                            </p>
                        </div>
                        <div className="text-right text-sm">
                            <p className="font-medium">
                                Generado el {formatDateTime(generatedAt)}
                            </p>
                            <p className="text-gray-600">
                                Histórico completo del sistema
                            </p>
                        </div>
                    </header>

                    <section className="grid grid-cols-3 gap-3 text-sm">
                        <Summary
                            label="Intentos de sesión"
                            value={totals.login_attempts}
                        />
                        <Summary
                            label="Intentos fallidos"
                            value={totals.failed_attempts}
                        />
                        <Summary
                            label="IPs distintas"
                            value={totals.unique_ips}
                        />
                        <Summary
                            label="Accesos auditados"
                            value={totals.access_logs}
                        />
                        <Summary
                            label="Acciones registradas"
                            value={totals.actions}
                        />
                        <Summary
                            label="Visitas acumuladas"
                            value={totals.page_visits}
                        />
                    </section>

                    <section className="space-y-2">
                        <h2 className="text-base font-semibold">
                            Intentos de inicio de sesión
                        </h2>
                        <table className="audit-table w-full border-collapse text-xs">
                            <thead>
                                <tr className="border-b border-gray-300 text-left">
                                    <th className="py-1 pr-2">Fecha</th>
                                    <th className="py-1 pr-2">Correo</th>
                                    <th className="py-1 pr-2">Usuario</th>
                                    <th className="py-1 pr-2">IP</th>
                                    <th className="py-1 pr-2">Resultado</th>
                                    <th className="py-1">Detalle</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loginAttempts.map((attempt) => (
                                    <tr
                                        key={attempt.id}
                                        className="border-b border-gray-200"
                                    >
                                        <td className="py-1 pr-2 whitespace-nowrap">
                                            {formatDateTime(attempt.created_at)}
                                        </td>
                                        <td className="py-1 pr-2">
                                            {attempt.email}
                                        </td>
                                        <td className="py-1 pr-2">
                                            {attempt.user?.name ?? '—'}
                                        </td>
                                        <td className="py-1 pr-2 font-mono">
                                            {attempt.ip_address ?? '—'}
                                        </td>
                                        <td className="py-1 pr-2">
                                            {attempt.successful
                                                ? 'Exitoso'
                                                : 'Fallido'}
                                        </td>
                                        <td className="py-1">
                                            {attempt.failure_reason ?? '—'}
                                        </td>
                                    </tr>
                                ))}
                                {loginAttempts.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="py-4 text-center text-gray-500"
                                        >
                                            Sin intentos registrados.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </section>

                    <section className="space-y-2">
                        <h2 className="text-base font-semibold">
                            Bitácora de acciones
                        </h2>
                        <table className="audit-table w-full border-collapse text-xs">
                            <thead>
                                <tr className="border-b border-gray-300 text-left">
                                    <th className="py-1 pr-2">Fecha</th>
                                    <th className="py-1 pr-2">Usuario</th>
                                    <th className="py-1 pr-2">Acción</th>
                                    <th className="py-1 pr-2">Entidad</th>
                                    <th className="py-1">Detalle</th>
                                </tr>
                            </thead>
                            <tbody>
                                {actionLog.map((entry) => (
                                    <tr
                                        key={entry.id}
                                        className="border-b border-gray-200"
                                    >
                                        <td className="py-1 pr-2 whitespace-nowrap">
                                            {formatDateTime(entry.created_at)}
                                        </td>
                                        <td className="py-1 pr-2">
                                            {entry.causer?.name ?? 'Sistema'}
                                        </td>
                                        <td className="py-1 pr-2">
                                            {entry.description}
                                        </td>
                                        <td className="py-1 pr-2 font-mono">
                                            {entry.subject_type
                                                ? `${entry.subject_type} #${entry.subject_id}`
                                                : '—'}
                                        </td>
                                        <td className="py-1">
                                            {formatProperties(entry.properties)}
                                        </td>
                                    </tr>
                                ))}
                                {actionLog.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="py-4 text-center text-gray-500"
                                        >
                                            Sin acciones registradas.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </section>

                    <section className="space-y-2">
                        <h2 className="text-base font-semibold">
                            Accesos registrados
                        </h2>
                        <table className="audit-table w-full border-collapse text-xs">
                            <thead>
                                <tr className="border-b border-gray-300 text-left">
                                    <th className="py-1 pr-2">Fecha</th>
                                    <th className="py-1 pr-2">Usuario</th>
                                    <th className="py-1 pr-2">Método</th>
                                    <th className="py-1 pr-2">Ruta</th>
                                    <th className="py-1 pr-2">IP</th>
                                    <th className="py-1 pr-2">Estado</th>
                                    <th className="py-1">Duración</th>
                                </tr>
                            </thead>
                            <tbody>
                                {accessLogs.map((log) => (
                                    <tr
                                        key={log.id}
                                        className="border-b border-gray-200"
                                    >
                                        <td className="py-1 pr-2 whitespace-nowrap">
                                            {formatDateTime(log.created_at)}
                                        </td>
                                        <td className="py-1 pr-2">
                                            {log.user?.name ?? 'Invitado'}
                                        </td>
                                        <td className="py-1 pr-2 font-mono">
                                            {log.method}
                                        </td>
                                        <td className="py-1 pr-2 font-mono">
                                            {log.route_name ?? log.path}
                                        </td>
                                        <td className="py-1 pr-2 font-mono">
                                            {log.ip_address ?? '—'}
                                        </td>
                                        <td className="py-1 pr-2">
                                            {log.status_code}
                                        </td>
                                        <td className="py-1">
                                            {log.duration_ms} ms
                                        </td>
                                    </tr>
                                ))}
                                {accessLogs.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="py-4 text-center text-gray-500"
                                        >
                                            Sin accesos auditados.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </section>

                    <section className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                            <h2 className="text-base font-semibold">
                                Recursos más accedidos
                            </h2>
                            <table className="w-full border-collapse text-xs">
                                <thead>
                                    <tr className="border-b border-gray-300 text-left">
                                        <th className="py-1 pr-2">Ruta</th>
                                        <th className="py-1 text-right">
                                            Accesos
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {topResources.map((row) => (
                                        <tr
                                            key={row.route_name}
                                            className="border-b border-gray-200"
                                        >
                                            <td className="py-1 pr-2 font-mono">
                                                {row.route_name}
                                            </td>
                                            <td className="py-1 text-right">
                                                {row.total}
                                            </td>
                                        </tr>
                                    ))}
                                    {topResources.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={2}
                                                className="py-4 text-center text-gray-500"
                                            >
                                                Sin datos disponibles.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-semibold">
                                Páginas más visitadas
                            </h2>
                            <table className="w-full border-collapse text-xs">
                                <thead>
                                    <tr className="border-b border-gray-300 text-left">
                                        <th className="py-1 pr-2">Página</th>
                                        <th className="py-1 pr-2 text-right">
                                            Visitas
                                        </th>
                                        <th className="py-1 text-right">
                                            Última visita
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {topPages.map((row) => (
                                        <tr
                                            key={row.path}
                                            className="border-b border-gray-200"
                                        >
                                            <td className="py-1 pr-2 font-mono">
                                                {row.path}
                                            </td>
                                            <td className="py-1 pr-2 text-right">
                                                {row.count}
                                            </td>
                                            <td className="py-1 text-right">
                                                {formatDateTime(
                                                    row.last_visited_at,
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    {topPages.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={3}
                                                className="py-4 text-center text-gray-500"
                                            >
                                                Sin visitas registradas.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}

function Summary({ label, value }: { label: string; value: number }) {
    return (
        <div className="rounded border border-gray-300 p-3">
            <p className="text-xs text-gray-500 uppercase">{label}</p>
            <p className="text-lg font-semibold">{value}</p>
        </div>
    );
}
