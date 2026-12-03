<?php

namespace App\Services;

use App\Models\Consultation;
use App\Models\OdontogramEntry;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Collection as SupportCollection;
use Illuminate\Support\Facades\DB;

class OdontogramService
{
    /**
     * @return Collection<int, OdontogramEntry>
     */
    public function latest(Patient $patient): Collection
    {
        return $patient->odontogramEntries()
            ->with('recorder')
            ->orderByDesc('recorded_at')
            ->orderByDesc('id')
            ->get()
            ->unique(fn (OdontogramEntry $entry): string => $entry->tooth.'-'.($entry->surface ?? 'all'))
            ->sortBy('tooth')
            ->values();
    }

    /**
     * @return Collection<int, OdontogramEntry>
     */
    public function history(Patient $patient): Collection
    {
        return $patient->odontogramEntries()
            ->with('recorder')
            ->orderByDesc('recorded_at')
            ->orderByDesc('id')
            ->get();
    }

    /**
     * @param  array{tooth: int, surface?: string|null, condition: string, notes?: string|null}  $data
     */
    public function record(Consultation $consultation, array $data, ?User $recorder = null): OdontogramEntry
    {
        return OdontogramEntry::query()->create([
            'patient_id' => $consultation->patient_id,
            'consultation_id' => $consultation->id,
            'tooth' => $data['tooth'],
            'surface' => $data['surface'] ?? null,
            'condition' => $data['condition'],
            'notes' => $data['notes'] ?? null,
            'recorded_by' => $recorder?->id,
            'recorded_at' => now(),
        ]);
    }

    /**
     * @param  array<int, array{tooth: int, surface?: string|null, condition: string, notes?: string|null}>  $entries
     * @return SupportCollection<int, OdontogramEntry>
     */
    public function recordMany(
        Consultation $consultation,
        array $entries,
        ?User $recorder = null,
        ?string $notes = null,
    ): SupportCollection {
        return DB::transaction(function () use ($consultation, $entries, $recorder, $notes): SupportCollection {
            return collect($entries)
                ->map(function (array $entry) use ($consultation, $recorder, $notes): OdontogramEntry {
                    if (! isset($entry['notes']) && $notes !== null) {
                        $entry['notes'] = $notes;
                    }

                    return $this->record($consultation, $entry, $recorder);
                })
                ->values();
        });
    }
}
