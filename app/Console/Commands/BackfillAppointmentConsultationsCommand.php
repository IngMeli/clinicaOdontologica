<?php

namespace App\Console\Commands;

use App\Enums\AppointmentStatus;
use App\Models\Appointment;
use App\Services\AppointmentConsultationService;
use Illuminate\Console\Command;

class BackfillAppointmentConsultationsCommand extends Command
{
    protected $signature = 'consultations:backfill
        {--dry-run : Muestra cuántas consultas se crearían sin guardar cambios}';

    protected $description = 'Genera las consultas faltantes para las citas ya marcadas como atendidas';

    public function handle(AppointmentConsultationService $consultations): int
    {
        $dryRun = (bool) $this->option('dry-run');
        $created = 0;
        $skipped = 0;

        Appointment::query()
            ->where('status', AppointmentStatus::Atendida->value)
            ->whereDoesntHave('consultation')
            ->orderBy('id')
            ->chunkById(100, function ($appointments) use ($consultations, $dryRun, &$created, &$skipped): void {
                foreach ($appointments as $appointment) {
                    if ($dryRun) {
                        $this->line(sprintf(
                            'Se crearía una consulta para la cita #%d del %s.',
                            $appointment->id,
                            (string) $appointment->scheduled_at,
                        ));
                        $created++;

                        continue;
                    }

                    try {
                        $consultation = $consultations->startFromAppointment($appointment);

                        $this->line(sprintf(
                            'Consulta %s creada para la cita #%d.',
                            $consultation->code,
                            $appointment->id,
                        ));
                        $created++;
                    } catch (\Throwable $exception) {
                        $skipped++;
                        $this->warn(sprintf(
                            'No se pudo procesar la cita #%d: %s',
                            $appointment->id,
                            $exception->getMessage(),
                        ));
                    }
                }
            });

        $this->info($dryRun
            ? "Simulación completada: {$created} consultas se crearían."
            : "Proceso completado: {$created} consultas creadas, {$skipped} con errores.");

        return self::SUCCESS;
    }
}
