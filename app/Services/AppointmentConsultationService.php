<?php

namespace App\Services;

use App\Enums\ConsultationStatus;
use App\Models\Appointment;
use App\Models\Consultation;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;

class AppointmentConsultationService
{
    public function __construct(private readonly DocumentNumberService $documents) {}

    /**
     * Crea (o devuelve) la consulta asociada a una cita atendida.
     */
    public function startFromAppointment(Appointment $appointment): Consultation
    {
        return DB::transaction(function () use ($appointment): Consultation {
            /** @var Appointment $locked */
            $locked = Appointment::query()
                ->whereKey($appointment->getKey())
                ->lockForUpdate()
                ->firstOrFail();

            $existing = Consultation::query()
                ->where('appointment_id', $locked->getKey())
                ->first();

            if ($existing instanceof Consultation) {
                return $existing;
            }

            $consultedAt = $locked->scheduled_at
                ? CarbonImmutable::parse((string) $locked->scheduled_at)
                : CarbonImmutable::now();

            return Consultation::query()->create([
                'code' => $this->documents->next(Consultation::class, 'code', 'CON'),
                'patient_id' => $locked->patient_id,
                'doctor_id' => $locked->doctor_id,
                'appointment_id' => $locked->getKey(),
                'consulted_at' => $consultedAt,
                'reason' => $locked->reason ?: 'Consulta odontológica',
                'status' => ConsultationStatus::Abierta->value,
            ]);
        });
    }
}
