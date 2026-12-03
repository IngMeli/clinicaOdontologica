import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    Phone,
    Printer,
    ScanLine,
} from 'lucide-react';
import { EntitySelect } from '@/components/entity-select';
import {
    OdontogramChart,
    conditionColor,
    conditionLabel,
} from '@/components/odontogram-chart';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { calculateAge, formatDateTime } from '@/lib/format';
import { show as showPatient } from '@/routes/patients';
import {
    index as patientOdontogram,
    print as printPatientOdontogram,
} from '@/routes/patients/odontogram';
import type { OdontogramEntry, Patient } from '@/types';

type PatientOption = {
    id: number;
    code: string;
    name: string;
};

type Props = {
    patient: Patient;
    patients: PatientOption[];
    odontogram: OdontogramEntry[];
    odontogramHistory: OdontogramEntry[];
};

function EmptyState({ message }: { message: string }) {
    return (
        <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            {message}
        </div>
    );
}

export default function PatientOdontogram({
    patient,
    patients,
    odontogram,
    odontogramHistory,
}: Props) {
    const age = calculateAge(patient.birth_date);
    const lastEntry = odontogramHistory[0];

    const selectPatient = (value: string) => {
        if (value) {
            router.get(patientOdontogram(Number(value)).url);
        }
    };

    return (
        <>
            <Head title="Expediente y Odontograma Digital" />

            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <PageHeader
                    eyebrow="Historial clínico"
                    title="Expediente y Odontograma Digital"
                    description="Vista consolidada del odontograma y los hallazgos clínicos registrados del paciente."
                    actions={
                        <>
                            <Button variant="outline" asChild>
                                <Link href={showPatient(patient.id).url}>
                                    <ArrowLeft className="size-4" />
                                    Volver a la ficha
                                </Link>
                            </Button>
                            <Button variant="outline" asChild>
                                <Link
                                    href={
                                        printPatientOdontogram(patient.id).url
                                    }
                                    target="_blank"
                                >
                                    <Printer className="size-4" />
                                    Imprimir historial
                                </Link>
                            </Button>
                        </>
                    }
                />

                <Card>
                    <CardContent className="flex flex-wrap items-end justify-between gap-4 p-4">
                        <div className="w-full max-w-xl space-y-1">
                            <Label htmlFor="patient-selector">Paciente</Label>
                            <EntitySelect
                                id="patient-selector"
                                value={String(patient.id)}
                                onChange={(event) =>
                                    selectPatient(event.target.value)
                                }
                                options={patients.map((option) => ({
                                    value: option.id,
                                    label: `${option.code} · ${option.name}`,
                                }))}
                                placeholder="Selecciona un paciente"
                            />
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <span className="rounded-full border bg-card px-3 py-1 font-medium text-foreground">
                                {patient.code}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border bg-card px-3 py-1">
                                <CalendarDays className="size-3.5" />
                                {age === null
                                    ? 'Edad no registrada'
                                    : `${age} años`}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border bg-card px-3 py-1">
                                <Phone className="size-3.5" />
                                {patient.phone ?? 'Sin teléfono'}
                            </span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <ScanLine className="size-4" />
                            Odontograma digital
                        </CardTitle>
                        <CardDescription>
                            Estado más reciente por pieza y superficie.
                            {lastEntry
                                ? ` Última actualización: ${formatDateTime(lastEntry.recorded_at)}.`
                                : ' Sin hallazgos registrados.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <OdontogramChart entries={odontogram} />
                        <p className="text-xs text-muted-foreground">
                            Para registrar nuevos hallazgos, abre una consulta
                            abierta del paciente. El odontograma de la consulta
                            conserva el historial de cada cambio.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Historial de hallazgos</CardTitle>
                        <CardDescription>
                            {odontogramHistory.length} registro(s) acumulados.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {odontogramHistory.length === 0 ? (
                            <EmptyState message="Este paciente aún no tiene hallazgos registrados en el odontograma." />
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="border-b text-left text-xs text-muted-foreground">
                                        <tr>
                                            <th className="py-2 pr-3">Fecha</th>
                                            <th className="py-2 pr-3">Pieza</th>
                                            <th className="py-2 pr-3">
                                                Superficie
                                            </th>
                                            <th className="py-2 pr-3">
                                                Condición
                                            </th>
                                            <th className="py-2 pr-3">
                                                Consulta
                                            </th>
                                            <th className="py-2 pr-3">Notas</th>
                                            <th className="py-2">
                                                Registrado por
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {odontogramHistory.map((entry) => (
                                            <tr
                                                key={entry.id}
                                                className="border-b border-border/60 last:border-0"
                                            >
                                                <td className="py-2 pr-3 whitespace-nowrap text-muted-foreground">
                                                    {formatDateTime(
                                                        entry.recorded_at,
                                                    )}
                                                </td>
                                                <td className="py-2 pr-3 font-medium">
                                                    {entry.tooth}
                                                </td>
                                                <td className="py-2 pr-3 capitalize">
                                                    {entry.surface ??
                                                        'Toda la pieza'}
                                                </td>
                                                <td className="py-2 pr-3">
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <span
                                                            className="size-2 rounded-full"
                                                            style={{
                                                                backgroundColor:
                                                                    conditionColor(
                                                                        entry.condition,
                                                                    ),
                                                            }}
                                                        />
                                                        {conditionLabel(
                                                            entry.condition,
                                                        )}
                                                    </span>
                                                </td>
                                                <td className="py-2 pr-3">
                                                    {entry.consultation_id ? (
                                                        <Link
                                                            href={`/consultas/${entry.consultation_id}`}
                                                            className="text-primary hover:underline"
                                                        >
                                                            Ver consulta
                                                        </Link>
                                                    ) : (
                                                        '—'
                                                    )}
                                                </td>
                                                <td className="max-w-56 py-2 pr-3 text-muted-foreground">
                                                    {entry.notes ?? '—'}
                                                </td>
                                                <td className="py-2 text-muted-foreground">
                                                    {entry.recorder?.name ??
                                                        'Sistema'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
