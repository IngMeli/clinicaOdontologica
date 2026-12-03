import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Printer } from 'lucide-react';
import { useEffect } from 'react';
import { OdontogramChart, conditionLabel } from '@/components/odontogram-chart';
import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/lib/format';
import { show as showConsultation } from '@/routes/consultations';
import type { Consultation, OdontogramEntry } from '@/types';

type Props = {
    consultation: Consultation;
    odontogram: OdontogramEntry[];
    odontogramHistory: OdontogramEntry[];
};

export default function OdontogramPrint({
    consultation,
    odontogram,
    odontogramHistory,
}: Props) {
    useEffect(() => {
        const timer = window.setTimeout(() => window.print(), 300);

        return () => window.clearTimeout(timer);
    }, []);

    const patient = consultation.patient;
    const doctor = consultation.doctor;

    return (
        <>
            <Head title={`Imprimir odontograma ${consultation.code ?? ''}`} />
            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    .odontogram-print,
                    .odontogram-print * { visibility: visible; }
                    .odontogram-print {
                        position: absolute;
                        inset: 0;
                        width: 100%;
                        padding: 0;
                        background: white;
                        color: black;
                    }
                    .no-print { display: none !important; }
                    @page { size: A4 landscape; margin: 12mm; }
                }
            `}</style>

            <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="no-print flex flex-wrap items-center justify-between gap-2">
                    <Button variant="outline" asChild>
                        <Link href={showConsultation(consultation.id).url}>
                            <ArrowLeft className="size-4" />
                            Volver a la consulta
                        </Link>
                    </Button>
                    <Button type="button" onClick={() => window.print()}>
                        <Printer className="size-4" />
                        Imprimir
                    </Button>
                </div>

                <div className="odontogram-print mx-auto w-full max-w-6xl space-y-5 border bg-white p-8 text-black">
                    <header className="flex items-start justify-between gap-6 border-b pb-4">
                        <div>
                            <p className="text-xl font-semibold">
                                Clínica Odontológica
                            </p>
                            <p className="text-sm text-gray-600">
                                Historial clínico y odontograma digital
                            </p>
                        </div>
                        <div className="text-right text-sm">
                            <p className="font-medium">
                                {consultation.code ?? 'Consulta'}
                            </p>
                            <p className="text-gray-600">
                                {formatDateTime(consultation.consulted_at)}
                            </p>
                        </div>
                    </header>

                    <section className="grid gap-4 text-sm sm:grid-cols-3">
                        <div>
                            <p className="text-xs text-gray-500 uppercase">
                                Paciente
                            </p>
                            <p className="font-medium">
                                {patient
                                    ? `${patient.first_name} ${patient.last_name}`
                                    : '—'}
                            </p>
                            <p className="text-gray-600">
                                {patient?.code ?? '—'}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase">
                                Doctor
                            </p>
                            <p className="font-medium">
                                {doctor?.user?.name ?? '—'}
                            </p>
                            <p className="text-gray-600">
                                {doctor?.specialty?.name ?? 'Sin especialidad'}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase">
                                Motivo
                            </p>
                            <p className="font-medium">
                                {consultation.reason ?? '—'}
                            </p>
                        </div>
                    </section>

                    {consultation.diagnosis && (
                        <section className="space-y-1 border-t pt-3 text-sm">
                            <p className="text-xs text-gray-500 uppercase">
                                Diagnóstico
                            </p>
                            <p>{consultation.diagnosis}</p>
                        </section>
                    )}

                    <section className="space-y-2 border-t pt-3">
                        <p className="text-sm font-semibold">Odontograma</p>
                        <OdontogramChart entries={odontogram} />
                    </section>

                    <section className="space-y-2 border-t pt-3">
                        <p className="text-sm font-semibold">
                            Historial de hallazgos
                        </p>
                        {odontogramHistory.length === 0 ? (
                            <p className="text-sm text-gray-600">
                                Sin hallazgos registrados.
                            </p>
                        ) : (
                            <table className="w-full border-collapse text-xs">
                                <thead>
                                    <tr className="border-b text-left">
                                        <th className="py-1.5 pr-2">Fecha</th>
                                        <th className="py-1.5 pr-2">Pieza</th>
                                        <th className="py-1.5 pr-2">
                                            Superficie
                                        </th>
                                        <th className="py-1.5 pr-2">
                                            Condición
                                        </th>
                                        <th className="py-1.5 pr-2">Notas</th>
                                        <th className="py-1.5">
                                            Registrado por
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {odontogramHistory.map((entry) => (
                                        <tr
                                            key={entry.id}
                                            className="border-b border-gray-200"
                                        >
                                            <td className="py-1.5 pr-2">
                                                {formatDateTime(
                                                    entry.recorded_at,
                                                )}
                                            </td>
                                            <td className="py-1.5 pr-2">
                                                {entry.tooth}
                                            </td>
                                            <td className="py-1.5 pr-2 capitalize">
                                                {entry.surface ??
                                                    'Toda la pieza'}
                                            </td>
                                            <td className="py-1.5 pr-2">
                                                {conditionLabel(
                                                    entry.condition,
                                                )}
                                            </td>
                                            <td className="py-1.5 pr-2">
                                                {entry.notes ?? '—'}
                                            </td>
                                            <td className="py-1.5">
                                                {entry.recorder?.name ??
                                                    'Sistema'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </section>

                    <footer className="border-t pt-3 text-xs text-gray-500">
                        Documento generado el{' '}
                        {formatDateTime(new Date().toISOString())}. Los
                        registros son acumulativos y conservan su historial.
                    </footer>
                </div>
            </div>
        </>
    );
}
