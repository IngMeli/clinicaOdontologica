import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarClock,
    Check,
    ClipboardList,
    Loader2,
    Lock,
    Pencil,
    Pill,
    Plus,
    Printer,
    Save,
    Stethoscope,
    UserRound,
} from 'lucide-react';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/confirm-dialog';
import {
    OdontogramChart,
    conditionColor,
    type PendingOdontogramEntry,
    type ToothSurface,
} from '@/components/odontogram-chart';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatAmount, formatDateTime } from '@/lib/format';
import { close, edit, index, show } from '@/routes/consultations';
import odontogramRoute from '@/routes/consultations/odontogram';
import type {
    Consultation,
    OdontogramConditionOption,
    OdontogramEntry,
    Prescription,
    TreatmentPlan,
} from '@/types';

type Props = {
    consultation: Consultation;
    odontogram: OdontogramEntry[];
    odontogramHistory: OdontogramEntry[];
    treatmentPlans: TreatmentPlan[];
    prescriptions: Prescription[];
    conditions: OdontogramConditionOption[];
    can: {
        update: boolean;
        close: boolean;
        view_odontogram: boolean;
        manage_odontogram: boolean;
        create_treatment_plan: boolean;
        create_prescription: boolean;
        view_treatment_plans: boolean;
        view_prescriptions: boolean;
    };
};

const quickConditionValues = [
    'caries',
    'obturado',
    'corona',
    'endodoncia',
    'extraido',
    'sano',
];

function EmptyState({ message }: { message: string }) {
    return (
        <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
            {message}
        </div>
    );
}

export default function ConsultationShow({
    consultation,
    odontogram,
    odontogramHistory,
    treatmentPlans,
    prescriptions,
    conditions,
    can,
}: Props) {
    const [activeCondition, setActiveCondition] = useState('caries');
    const [extraCondition, setExtraCondition] = useState('');
    const [confirmClose, setConfirmClose] = useState(false);
    const [processing, setProcessing] = useState(false);

    const form = useForm<{
        entries: PendingOdontogramEntry[];
        notes: string;
    }>({
        entries: [],
        notes: '',
    });

    const conditionLabels = new Map(
        conditions.map((condition) => [condition.value, condition.label]),
    );

    const labelForCondition = (value: string) =>
        conditionLabels.get(value) ?? value.replaceAll('_', ' ');

    const quickConditions = quickConditionValues.map((value) => ({
        value,
        label: labelForCondition(value),
    }));

    const extraConditions = conditions.filter(
        (condition) => !quickConditionValues.includes(condition.value),
    );

    const odontogramError =
        (form.errors as Record<string, string | undefined>).entries ??
        (form.errors as Record<string, string | undefined>).notes ??
        (form.errors as Record<string, string | undefined>).consultation;

    const handleSurfaceClick = (tooth: number, surface: ToothSurface) => {
        const entries = form.data.entries;
        const existing = entries.find(
            (entry) => entry.tooth === tooth && entry.surface === surface,
        );

        if (existing?.condition === activeCondition) {
            form.setData(
                'entries',
                entries.filter((entry) => entry !== existing),
            );

            return;
        }

        form.setData(
            'entries',
            existing
                ? entries.map((entry) =>
                      entry === existing
                          ? { ...entry, condition: activeCondition }
                          : entry,
                  )
                : [...entries, { tooth, surface, condition: activeCondition }],
        );
    };

    const submitOdontogram = () => {
        if (form.data.entries.length === 0) {
            return;
        }

        form.post(odontogramRoute.batch(consultation.id).url, {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setActiveCondition('caries');
                setExtraCondition('');
            },
        });
    };

    const closeConsultation = () => {
        setProcessing(true);
        router.patch(
            close(consultation.id).url,
            {},
            {
                preserveScroll: true,
                onFinish: () => {
                    setProcessing(false);
                    setConfirmClose(false);
                },
            },
        );
    };

    return (
        <>
            <Head title={consultation.code ?? 'Consulta'} />

            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <PageHeader
                    eyebrow={consultation.code ?? 'Consulta'}
                    title="Consulta clínica"
                    description={`${consultation.patient?.first_name ?? 'Paciente'} ${consultation.patient?.last_name ?? ''} · ${formatDateTime(consultation.consulted_at)}`}
                    actions={
                        <>
                            <Button variant="outline" asChild>
                                <Link href={index().url}>
                                    <ArrowLeft className="size-4" />
                                    Volver
                                </Link>
                            </Button>
                            {can.update && (
                                <Button variant="outline" asChild>
                                    <Link href={edit(consultation.id).url}>
                                        <Pencil className="size-4" />
                                        Editar
                                    </Link>
                                </Button>
                            )}
                            {can.close && (
                                <Button
                                    variant="secondary"
                                    onClick={() => setConfirmClose(true)}
                                    disabled={!consultation.diagnosis}
                                    title={
                                        consultation.diagnosis
                                            ? undefined
                                            : 'Registra un diagnóstico antes de cerrar.'
                                    }
                                >
                                    <Lock className="size-4" />
                                    Cerrar consulta
                                </Button>
                            )}
                        </>
                    }
                />

                <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
                    <Card>
                        <CardHeader>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Stethoscope className="size-4 text-primary" />
                                        Datos de la consulta
                                    </CardTitle>
                                    <CardDescription>
                                        Motivo, diagnóstico y evolución de la
                                        atención.
                                    </CardDescription>
                                </div>
                                <StatusBadge status={consultation.status} />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1">
                                    <p className="text-xs text-muted-foreground">
                                        Paciente
                                    </p>
                                    <Link
                                        href={`/pacientes/${consultation.patient_id}`}
                                        className="flex items-center gap-2 font-medium hover:underline"
                                    >
                                        <UserRound className="size-4 text-muted-foreground" />
                                        {consultation.patient?.first_name}{' '}
                                        {consultation.patient?.last_name}
                                    </Link>
                                    <p className="font-mono text-xs text-muted-foreground">
                                        {consultation.patient?.code}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs text-muted-foreground">
                                        Doctor
                                    </p>
                                    <p className="font-medium">
                                        {consultation.doctor?.user?.name ??
                                            'Sin doctor'}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {consultation.doctor?.specialty?.name ??
                                            'Sin especialidad'}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs text-muted-foreground">
                                        Fecha
                                    </p>
                                    <p className="flex items-center gap-2 font-medium">
                                        <CalendarClock className="size-4 text-muted-foreground" />
                                        {formatDateTime(
                                            consultation.consulted_at,
                                        )}
                                    </p>
                                </div>
                                {consultation.appointment_id && (
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">
                                            Cita de origen
                                        </p>
                                        <Link
                                            href={`/agenda/${consultation.appointment_id}`}
                                            className="font-medium hover:underline"
                                        >
                                            Ver cita #
                                            {consultation.appointment_id}
                                        </Link>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-1 border-t pt-4">
                                <p className="text-xs text-muted-foreground">
                                    Motivo
                                </p>
                                <p className="text-sm whitespace-pre-line">
                                    {consultation.reason}
                                </p>
                            </div>

                            <div className="grid gap-4 border-t pt-4 md:grid-cols-2">
                                <div className="space-y-1">
                                    <p className="text-xs text-muted-foreground">
                                        Diagnóstico
                                    </p>
                                    <p className="text-sm whitespace-pre-line">
                                        {consultation.diagnosis ??
                                            'Sin diagnóstico registrado.'}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs text-muted-foreground">
                                        Observaciones
                                    </p>
                                    <p className="text-sm whitespace-pre-line">
                                        {consultation.observations ??
                                            'Sin observaciones.'}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Acciones clínicas</CardTitle>
                            <CardDescription>
                                Crea planes o recetas vinculados a esta
                                consulta.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                            {can.create_treatment_plan && (
                                <Button asChild>
                                    <Link
                                        href={`/planes-tratamiento/crear?patient_id=${consultation.patient_id}&consultation_id=${consultation.id}`}
                                    >
                                        <ClipboardList className="size-4" />
                                        Nuevo plan de tratamiento
                                    </Link>
                                </Button>
                            )}
                            {can.create_prescription && (
                                <Button variant="outline" asChild>
                                    <Link
                                        href={`/recetas/crear?patient_id=${consultation.patient_id}&consultation_id=${consultation.id}`}
                                    >
                                        <Pill className="size-4" />
                                        Emitir receta
                                    </Link>
                                </Button>
                            )}
                            {!can.create_treatment_plan &&
                                !can.create_prescription && (
                                    <p className="text-sm text-muted-foreground">
                                        No tienes permisos para crear registros
                                        clínicos.
                                    </p>
                                )}
                        </CardContent>
                    </Card>
                </div>

                {can.view_odontogram && (
                    <Card>
                        <CardHeader>
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <CardTitle>Odontograma</CardTitle>
                                    <CardDescription>
                                        Estado más reciente por pieza y
                                        superficie. Cada guardado conserva el
                                        registro anterior.
                                    </CardDescription>
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                    <Link
                                        href={odontogramRoute.print.url(
                                            consultation.id,
                                        )}
                                        target="_blank"
                                    >
                                        <Printer className="size-4" />
                                        Imprimir historial
                                    </Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            {can.manage_odontogram && (
                                <div className="space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div className="flex flex-wrap items-center gap-2">
                                            {quickConditions.map((option) => (
                                                <button
                                                    key={option.value}
                                                    type="button"
                                                    onClick={() => {
                                                        setActiveCondition(
                                                            option.value,
                                                        );
                                                        setExtraCondition('');
                                                    }}
                                                    className={
                                                        activeCondition ===
                                                        option.value
                                                            ? 'flex items-center gap-2 rounded-full border border-primary bg-primary/10 px-3 py-1.5 text-xs font-medium text-foreground transition-colors'
                                                            : 'flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent'
                                                    }
                                                >
                                                    <span
                                                        className="size-2.5 rounded-full"
                                                        style={{
                                                            backgroundColor:
                                                                conditionColor(
                                                                    option.value,
                                                                ),
                                                        }}
                                                    />
                                                    {option.label}
                                                </button>
                                            ))}
                                            <select
                                                value={extraCondition}
                                                onChange={(event) => {
                                                    setExtraCondition(
                                                        event.target.value,
                                                    );

                                                    if (event.target.value) {
                                                        setActiveCondition(
                                                            event.target.value,
                                                        );
                                                    }
                                                }}
                                                className="h-8 rounded-full border border-input bg-card px-3 text-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                            >
                                                <option value="">
                                                    Más condiciones…
                                                </option>
                                                {extraConditions.map(
                                                    (condition) => (
                                                        <option
                                                            key={
                                                                condition.value
                                                            }
                                                            value={
                                                                condition.value
                                                            }
                                                        >
                                                            {condition.label}
                                                        </option>
                                                    ),
                                                )}
                                            </select>
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Herramienta activa:{' '}
                                            <span className="font-medium text-foreground">
                                                {labelForCondition(
                                                    activeCondition,
                                                )}
                                            </span>
                                        </p>
                                    </div>

                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="odontogram-notes"
                                            className="text-xs"
                                        >
                                            Nota para los hallazgos (opcional)
                                        </Label>
                                        <Input
                                            id="odontogram-notes"
                                            value={form.data.notes}
                                            onChange={(event) =>
                                                form.setData(
                                                    'notes',
                                                    event.target.value,
                                                )
                                            }
                                            placeholder="Ej. Lesión visible en cara oclusal"
                                        />
                                    </div>

                                    {odontogramError && (
                                        <p className="text-xs text-destructive">
                                            {odontogramError}
                                        </p>
                                    )}
                                </div>
                            )}

                            <OdontogramChart
                                entries={odontogram}
                                pending={form.data.entries}
                                onSurfaceClick={
                                    can.manage_odontogram
                                        ? handleSurfaceClick
                                        : undefined
                                }
                            />

                            {can.manage_odontogram && (
                                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 p-3">
                                    <p className="text-xs text-muted-foreground">
                                        {form.data.entries.length > 0
                                            ? `${form.data.entries.length} hallazgo(s) pendiente(s) de guardar`
                                            : 'Haz clic en una o más superficies del odontograma para registrar hallazgos.'}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        {form.data.entries.length > 0 && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => {
                                                    form.setData('entries', []);
                                                    form.setData('notes', '');
                                                }}
                                                disabled={form.processing}
                                            >
                                                Descartar
                                            </Button>
                                        )}
                                        <Button
                                            type="button"
                                            onClick={submitOdontogram}
                                            disabled={
                                                form.processing ||
                                                form.data.entries.length === 0
                                            }
                                        >
                                            {form.processing ? (
                                                <Loader2 className="size-4 animate-spin" />
                                            ) : (
                                                <Save className="size-4" />
                                            )}
                                            Guardar nuevo registro de
                                            odontograma
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {odontogramHistory.length > 0 && (
                                <div className="space-y-2">
                                    <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                                        Historial reciente
                                    </p>
                                    <div className="space-y-1">
                                        {odontogramHistory
                                            .slice(0, 10)
                                            .map((entry) => (
                                                <div
                                                    key={entry.id}
                                                    className="flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm"
                                                >
                                                    <div>
                                                        <span className="font-medium">
                                                            Pieza {entry.tooth}
                                                        </span>
                                                        {entry.surface && (
                                                            <span className="text-muted-foreground">
                                                                {' '}
                                                                ·{' '}
                                                                {entry.surface}
                                                            </span>
                                                        )}
                                                        <span className="ml-2 inline-flex items-center gap-1.5">
                                                            <span
                                                                className="size-2 rounded-full"
                                                                style={{
                                                                    backgroundColor:
                                                                        conditionColor(
                                                                            entry.condition,
                                                                        ),
                                                                }}
                                                            />
                                                            {conditionLabels.get(
                                                                entry.condition,
                                                            ) ??
                                                                entry.condition.replaceAll(
                                                                    '_',
                                                                    ' ',
                                                                )}
                                                        </span>
                                                        {entry.notes && (
                                                            <p className="text-xs text-muted-foreground">
                                                                {entry.notes}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-muted-foreground">
                                                        {formatDateTime(
                                                            entry.recorded_at,
                                                        )}{' '}
                                                        ·{' '}
                                                        {entry.recorder?.name ??
                                                            'Sistema'}
                                                    </p>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}

                <div className="grid gap-4 xl:grid-cols-2">
                    {can.view_treatment_plans && (
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between gap-2">
                                    <div>
                                        <CardTitle>
                                            Planes de tratamiento
                                        </CardTitle>
                                        <CardDescription>
                                            Propuestas y avance clínico.
                                        </CardDescription>
                                    </div>
                                    {can.create_treatment_plan && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            asChild
                                        >
                                            <Link
                                                href={`/planes-tratamiento/crear?patient_id=${consultation.patient_id}&consultation_id=${consultation.id}`}
                                            >
                                                <Plus className="size-4" />
                                                Nuevo
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {treatmentPlans.length ? (
                                    treatmentPlans.map((plan) => (
                                        <Link
                                            key={plan.id}
                                            href={`/planes-tratamiento/${plan.id}`}
                                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-sm transition-colors hover:bg-accent"
                                        >
                                            <div>
                                                <p className="font-medium">
                                                    {plan.code ??
                                                        `Plan #${plan.id}`}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {plan.doctor?.user?.name ??
                                                        'Sin doctor'}{' '}
                                                    · {plan.items_count ?? 0}{' '}
                                                    procedimientos
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium">
                                                    {formatAmount(plan.total)}
                                                </p>
                                                <StatusBadge
                                                    status={plan.status}
                                                />
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <EmptyState message="Sin planes asociados a esta consulta." />
                                )}
                            </CardContent>
                        </Card>
                    )}

                    {can.view_prescriptions && (
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between gap-2">
                                    <div>
                                        <CardTitle>Recetas</CardTitle>
                                        <CardDescription>
                                            Prescripciones emitidas en esta
                                            atención.
                                        </CardDescription>
                                    </div>
                                    {can.create_prescription && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            asChild
                                        >
                                            <Link
                                                href={`/recetas/crear?patient_id=${consultation.patient_id}&consultation_id=${consultation.id}`}
                                            >
                                                <Plus className="size-4" />
                                                Nueva
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {prescriptions.length ? (
                                    prescriptions.map((prescription) => (
                                        <Link
                                            key={prescription.id}
                                            href={`/recetas/${prescription.id}`}
                                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-sm transition-colors hover:bg-accent"
                                        >
                                            <div>
                                                <p className="font-medium">
                                                    {prescription.code ??
                                                        `Receta #${prescription.id}`}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatDateTime(
                                                        prescription.issued_at,
                                                    )}{' '}
                                                    ·{' '}
                                                    {prescription.doctor?.user
                                                        ?.name ?? 'Sin doctor'}
                                                </p>
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                {prescription.items_count ?? 0}{' '}
                                                medicamentos
                                            </p>
                                        </Link>
                                    ))
                                ) : (
                                    <EmptyState message="Sin recetas asociadas a esta consulta." />
                                )}
                            </CardContent>
                        </Card>
                    )}
                </div>

                <div className="flex justify-start">
                    <Button variant="ghost" size="sm" asChild>
                        <Link href={show(consultation.id).url}>
                            <Check className="size-4" />
                            Actualizar vista
                        </Link>
                    </Button>
                </div>
            </div>

            <ConfirmDialog
                open={confirmClose}
                onOpenChange={setConfirmClose}
                title="Cerrar consulta"
                description="La consulta quedará cerrada y no podrá editarse ni modificarse su odontograma. El historial se conserva."
                confirmLabel="Cerrar consulta"
                processing={processing}
                onConfirm={closeConsultation}
            />
        </>
    );
}
