<?php

namespace App\Http\Controllers;

use App\Enums\RoleName;
use App\Models\Patient;
use App\Models\User;
use App\Services\AuditLogger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class PatientPortalAccessController extends Controller
{
    public function __construct(
        private readonly AuditLogger $audit,
    ) {}

    /**
     * Crea una cuenta de portal para un paciente existente.
     */
    public function store(Request $request, Patient $patient): RedirectResponse
    {
        Gate::authorize('managePortalAccess', $patient);

        if ($patient->user_id !== null) {
            throw ValidationException::withMessages([
                'email' => 'Este paciente ya tiene acceso al portal.',
            ]);
        }

        $validated = $request->validate([
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'string', Password::defaults(), 'confirmed'],
        ]);

        DB::transaction(function () use ($patient, $validated): void {
            $user = User::query()->create([
                'name' => trim($patient->first_name.' '.$patient->last_name),
                'email' => $validated['email'],
                'phone' => $patient->phone,
                'password' => $validated['password'],
                'active' => true,
                'email_verified_at' => now(),
            ]);

            $user->assignRole(RoleName::Paciente->value);

            $patient->user()->associate($user);

            if ($patient->email === null) {
                $patient->email = $validated['email'];
            }

            $patient->save();

            $this->audit->log('Acceso al portal creado', $user, [
                'patient_id' => $patient->id,
                'patient_code' => $patient->code,
            ]);
        });

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Acceso al portal creado correctamente.',
        ]);

        return back();
    }

    /**
     * Activa o desactiva el acceso al portal del paciente.
     */
    public function update(Request $request, Patient $patient): RedirectResponse
    {
        Gate::authorize('managePortalAccess', $patient);

        $user = $patient->user;

        if ($user === null) {
            throw ValidationException::withMessages([
                'email' => 'Este paciente no tiene acceso al portal.',
            ]);
        }

        $validated = $request->validate([
            'active' => ['required', 'boolean'],
        ]);

        $user->forceFill(['active' => $validated['active']])->save();

        $this->audit->log(
            $validated['active'] ? 'Acceso al portal activado' : 'Acceso al portal desactivado',
            $user,
            ['patient_id' => $patient->id],
        );

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => $validated['active']
                ? 'Acceso al portal activado.'
                : 'Acceso al portal desactivado.',
        ]);

        return back();
    }

    /**
     * Restablece la contraseña del acceso al portal.
     */
    public function updatePassword(Request $request, Patient $patient): RedirectResponse
    {
        Gate::authorize('managePortalAccess', $patient);

        $user = $patient->user;

        if ($user === null) {
            throw ValidationException::withMessages([
                'email' => 'Este paciente no tiene acceso al portal.',
            ]);
        }

        $validated = $request->validate([
            'password' => ['required', 'string', Password::defaults(), 'confirmed'],
        ]);

        $user->forceFill(['password' => $validated['password']])->save();

        $this->audit->log('Contraseña del portal restablecida', $user, [
            'patient_id' => $patient->id,
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Contraseña del portal actualizada.',
        ]);

        return back();
    }
}
