import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { OdontogramEntry } from '@/types';

export type ToothSurface =
    | 'oclusal'
    | 'mesial'
    | 'distal'
    | 'vestibular'
    | 'lingual';

export type PendingOdontogramEntry = {
    tooth: number;
    surface: ToothSurface;
    condition: string;
};

type Props = {
    entries: OdontogramEntry[];
    pending?: PendingOdontogramEntry[];
    onSurfaceClick?: (tooth: number, surface: ToothSurface) => void;
    showLegend?: boolean;
};

const upperRight = [18, 17, 16, 15, 14, 13, 12, 11];
const upperLeft = [21, 22, 23, 24, 25, 26, 27, 28];
const lowerRight = [48, 47, 46, 45, 44, 43, 42, 41];
const lowerLeft = [31, 32, 33, 34, 35, 36, 37, 38];

const upperRightPrimary = [55, 54, 53, 52, 51];
const upperLeftPrimary = [61, 62, 63, 64, 65];
const lowerRightPrimary = [85, 84, 83, 82, 81];
const lowerLeftPrimary = [71, 72, 73, 74, 75];
const conditionLabels: Record<string, string> = {
    diente_erupcionado: 'Diente erupcionado',
    caries: 'Caries',
    obturado: 'Obturado',
    extraido: 'Extraído',
    corona_provisional: 'Corona provisional',
    bruxismo: 'Bruxismo',
    restauracion_provisional: 'Restauración provisional',
    protesis_fija: 'Prótesis fija',
    corona: 'Corona',
    protesis_removible: 'Prótesis removible',
    incrustacion_estetica: 'Incrustación estética',
    endodoncia: 'Endodoncia',
    fractura_dental: 'Fractura dental',
    movilidad_patologica: 'Movilidad patológica',
    pieza_mal_posicionada: 'Pieza mal posicionada',
    tratamiento_conductos: 'Tratamiento de conductos',
    fractura: 'Fractura',
    implante: 'Implante',
    mancha_blanca: 'Mancha blanca',
    sellante: 'Sellante',
    surco_profundo: 'Surco profundo',
    hipoplasia: 'Hipoplasia',
    sano: 'Sano',
};

const conditionColors: Record<string, string> = {
    caries: '#ef4444',
    obturado: '#0ea5e9',
    corona: '#f59e0b',
    endodoncia: '#8b5cf6',
    extraido: '#64748b',
    sano: '#10b981',
    implante: '#14b8a6',
    sellante: '#06b6d4',
    fractura: '#f97316',
    fractura_dental: '#f97316',
    diente_erupcionado: '#22c55e',
    corona_provisional: '#fbbf24',
    bruxismo: '#eab308',
    restauracion_provisional: '#38bdf8',
    protesis_fija: '#6366f1',
    protesis_removible: '#818cf8',
    incrustacion_estetica: '#d946ef',
    movilidad_patologica: '#f43f5e',
    pieza_mal_posicionada: '#a855f7',
    tratamiento_conductos: '#7c3aed',
    mancha_blanca: '#cbd5e1',
    surco_profundo: '#22d3ee',
    hipoplasia: '#84cc16',
};

const surfaceLabels: Record<ToothSurface, string> = {
    oclusal: 'Oclusal',
    mesial: 'Mesial',
    distal: 'Distal',
    vestibular: 'Vestibular',
    lingual: 'Lingual / palatino',
};

export function conditionColor(condition?: string | null): string | undefined {
    if (!condition) {
        return undefined;
    }

    return conditionColors[condition] ?? '#94a3b8';
}

export function conditionLabel(condition: string): string {
    return conditionLabels[condition] ?? condition.replaceAll('_', ' ');
}

type Mark = {
    condition: string;
    pending: boolean;
};

type Layout = {
    top: ToothSurface;
    left: ToothSurface;
    right: ToothSurface;
    bottom: ToothSurface;
};

function quadrantOf(tooth: number): 1 | 2 | 3 | 4 {
    const quadrant = Math.floor(tooth / 10);

    return (quadrant > 4 ? quadrant - 4 : quadrant) as 1 | 2 | 3 | 4;
}

function layoutFor(tooth: number): Layout {
    const quadrant = quadrantOf(tooth);
    const upper = quadrant === 1 || quadrant === 2;
    const mesialOnRight = quadrant === 1 || quadrant === 4;

    return {
        top: upper ? 'vestibular' : 'lingual',
        bottom: upper ? 'lingual' : 'vestibular',
        left: mesialOnRight ? 'distal' : 'mesial',
        right: mesialOnRight ? 'mesial' : 'distal',
    };
}

function markKey(tooth: number, surface: string): string {
    return `${tooth}:${surface}`;
}

function buildMarks(
    entries: OdontogramEntry[],
    pending: PendingOdontogramEntry[],
): Map<string, Mark> {
    const marks = new Map<string, Mark>();

    const sorted = [...entries].sort(
        (left, right) =>
            new Date(left.recorded_at).getTime() -
            new Date(right.recorded_at).getTime(),
    );

    for (const entry of sorted) {
        marks.set(markKey(entry.tooth, entry.surface ?? 'whole'), {
            condition: entry.condition,
            pending: false,
        });
    }

    for (const entry of pending) {
        marks.set(markKey(entry.tooth, entry.surface), {
            condition: entry.condition,
            pending: true,
        });
    }

    return marks;
}

function markFor(
    marks: Map<string, Mark>,
    tooth: number,
    surface: ToothSurface,
): Mark | null {
    return (
        marks.get(markKey(tooth, surface)) ??
        marks.get(markKey(tooth, 'whole')) ??
        null
    );
}

function SurfaceCell({
    tooth,
    surface,
    mark,
    onSelect,
    className,
}: {
    tooth: number;
    surface: ToothSurface;
    mark: Mark | null;
    onSelect?: () => void;
    className?: string;
}) {
    const color = mark ? conditionColor(mark.condition) : undefined;
    const label = mark ? conditionLabel(mark.condition) : 'Sin registro';

    return (
        <button
            type="button"
            disabled={!onSelect}
            onClick={onSelect}
            title={`Pieza ${tooth} · ${surfaceLabels[surface]}: ${label}`}
            aria-label={`Pieza ${tooth}, ${surfaceLabels[surface]}: ${label}`}
            className={cn(
                'min-h-0 min-w-0 transition-colors',
                className,
                !mark && 'bg-muted/50',
                onSelect && !mark && 'hover:bg-primary/25',
                mark?.pending && 'z-10 ring-1 ring-primary ring-inset',
                onSelect ? 'cursor-pointer' : 'cursor-default',
            )}
            style={color ? { backgroundColor: color } : undefined}
        />
    );
}

function Tooth({
    tooth,
    marks,
    onSurfaceClick,
}: {
    tooth: number;
    marks: Map<string, Mark>;
    onSurfaceClick?: (tooth: number, surface: ToothSurface) => void;
}) {
    const layout = layoutFor(tooth);
    const select = (surface: ToothSurface) => {
        if (onSurfaceClick) {
            onSurfaceClick(tooth, surface);
        }
    };

    const cell = (surface: ToothSurface, position: string) => (
        <SurfaceCell
            key={surface}
            tooth={tooth}
            surface={surface}
            mark={markFor(marks, tooth, surface)}
            onSelect={onSurfaceClick ? () => select(surface) : undefined}
            className={position}
        />
    );

    const surfaces: ToothSurface[] = [
        layout.top,
        layout.left,
        'oclusal',
        layout.right,
        layout.bottom,
    ];
    const hasPending = surfaces.some(
        (surface) => markFor(marks, tooth, surface)?.pending,
    );

    return (
        <div className="flex w-11 shrink-0 flex-col items-center gap-0.5">
            <span className="text-[10px] font-medium text-muted-foreground tabular-nums">
                {tooth}
            </span>
            <div
                className={cn(
                    'grid h-11 w-11 grid-cols-3 grid-rows-3 gap-px overflow-hidden rounded-[3px] border border-border bg-muted/60 p-px',
                    hasPending && 'ring-2 ring-primary/50 ring-offset-1',
                )}
            >
                <span />
                {cell(layout.top, 'col-start-2 row-start-1')}
                <span />
                {cell(layout.left, 'col-start-1 row-start-2')}
                {cell('oclusal', 'col-start-2 row-start-2')}
                {cell(layout.right, 'col-start-3 row-start-2')}
                <span />
                {cell(layout.bottom, 'col-start-2 row-start-3')}
                <span />
            </div>
            <span className="text-[8px] text-muted-foreground">Pieza</span>
        </div>
    );
}

function ArcadeRow({
    teeth,
    marks,
    onSurfaceClick,
}: {
    teeth: number[];
    marks: Map<string, Mark>;
    onSurfaceClick?: (tooth: number, surface: ToothSurface) => void;
}) {
    return (
        <div className="flex justify-center gap-1.5">
            {teeth.map((tooth) => (
                <Tooth
                    key={tooth}
                    tooth={tooth}
                    marks={marks}
                    onSurfaceClick={onSurfaceClick}
                />
            ))}
        </div>
    );
}

function ArcadeLabels({ lower = false }: { lower?: boolean }) {
    if (lower) {
        return (
            <div className="grid w-full grid-cols-3 gap-3 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
                <span>Cuadrante inferior derecho</span>
                <span className="text-center text-primary">
                    Arcada mandibular inferior
                </span>
                <span className="text-right">Cuadrante inferior izquierdo</span>
            </div>
        );
    }

    return (
        <div className="grid w-full grid-cols-3 gap-3 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
            <span>Cuadrante superior derecho</span>
            <span className="text-center text-primary">
                Arcada maxilar superior
            </span>
            <span className="text-right">Cuadrante superior izquierdo</span>
        </div>
    );
}

function OcclusalLine() {
    return (
        <div className="flex min-w-max items-center gap-3 py-1">
            <div className="flex-1 border-t border-dashed" />
            <span className="rounded-full border bg-card px-3 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                Línea oclusal
            </span>
            <div className="flex-1 border-t border-dashed" />
        </div>
    );
}

export function OdontogramChart({
    entries,
    pending = [],
    onSurfaceClick,
    showLegend,
}: Props) {
    const marks = buildMarks(entries, pending);
    const primaryTeeth = [
        ...upperRightPrimary,
        ...upperLeftPrimary,
        ...lowerRightPrimary,
        ...lowerLeftPrimary,
    ];
    const hasPrimary = [
        ...entries.map((entry) => entry.tooth),
        ...pending.map((entry) => entry.tooth),
    ].some((tooth) => primaryTeeth.includes(tooth));
    const [showPrimary, setShowPrimary] = useState(hasPrimary);

    return (
        <div className="space-y-4">
            <div className="overflow-x-auto rounded-lg border bg-muted/20 p-3">
                <div className="min-w-max space-y-2">
                    <ArcadeLabels />
                    <ArcadeRow
                        teeth={[...upperRight, ...upperLeft]}
                        marks={marks}
                        onSurfaceClick={onSurfaceClick}
                    />
                    <OcclusalLine />
                    <ArcadeRow
                        teeth={[...lowerRight, ...lowerLeft]}
                        marks={marks}
                        onSurfaceClick={onSurfaceClick}
                    />
                    <ArcadeLabels lower />
                </div>
            </div>

            <div className="rounded-lg border p-3">
                <button
                    type="button"
                    onClick={() => setShowPrimary((current) => !current)}
                    className="flex w-full items-center justify-between text-xs font-medium text-muted-foreground"
                >
                    <span>Dentición temporal (opcional)</span>
                    <span className="text-primary">
                        {showPrimary ? 'Ocultar' : 'Mostrar'}
                    </span>
                </button>
                {showPrimary && (
                    <div className="mt-3 overflow-x-auto">
                        <div className="min-w-max space-y-2">
                            <ArcadeRow
                                teeth={[
                                    ...upperRightPrimary,
                                    ...upperLeftPrimary,
                                ]}
                                marks={marks}
                                onSurfaceClick={onSurfaceClick}
                            />
                            <OcclusalLine />
                            <ArcadeRow
                                teeth={[
                                    ...lowerRightPrimary,
                                    ...lowerLeftPrimary,
                                ]}
                                marks={marks}
                                onSurfaceClick={onSurfaceClick}
                            />
                        </div>
                    </div>
                )}
            </div>

            {showLegend !== false && !onSurfaceClick && (
                <div className="grid gap-1.5 text-xs sm:grid-cols-2 lg:grid-cols-4">
                    {Object.entries(conditionLabels).map(
                        ([condition, label]) => (
                            <div
                                key={condition}
                                className="flex items-center gap-2 rounded-md border bg-card px-2 py-1"
                            >
                                <span
                                    className="size-2.5 rounded-full"
                                    style={{
                                        backgroundColor:
                                            conditionColor(condition),
                                    }}
                                />
                                <span className="text-[11px] text-muted-foreground">
                                    {label}
                                </span>
                            </div>
                        ),
                    )}
                </div>
            )}
        </div>
    );
}
