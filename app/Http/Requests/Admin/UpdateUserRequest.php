<?php

namespace App\Http\Requests\Admin;

use App\Enums\RoleName;
use App\Models\Patient;
use App\Models\User;
use App\Support\Permissions;
use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class UpdateUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();

        return $user instanceof User && $user->can(Permissions::USERS_MANAGE);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $target = $this->route('user');
        $doctor = $target instanceof User ? $target->doctor : null;
        $patient = $target instanceof User ? $target->patient : null;

        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($target instanceof User ? $target->id : null),
            ],
            'phone' => ['nullable', 'string', 'max:30'],
            'password' => ['nullable', 'string', Password::defaults(), 'confirmed'],
            'roles' => ['required', 'array', 'min:1'],
            'roles.*' => ['required', Rule::in(array_map(fn (RoleName $role): string => $role->value, RoleName::cases()))],
            'specialty_id' => ['nullable', 'integer', 'exists:specialties,id'],
            'license_number' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('doctors', 'license_number')->ignore($doctor?->id),
            ],
            'active' => ['boolean'],
            'patient' => ['nullable', 'array'],
            'patient.first_name' => ['nullable', 'string', 'max:100'],
            'patient.last_name' => ['nullable', 'string', 'max:100'],
            'patient.ci' => [
                'nullable',
                'string',
                'max:20',
                function (string $attribute, mixed $value, Closure $fail) use ($patient): void {
                    $linked = Patient::query()
                        ->where('ci', $value)
                        ->whereNotNull('user_id')
                        ->when($patient !== null, fn ($query) => $query->whereKeyNot($patient->id))
                        ->exists();

                    if ($linked) {
                        $fail('Ya existe un paciente con esa cédula vinculado a otra cuenta.');
                    }
                },
            ],
            'patient.birth_date' => [
                'nullable',
                'regex:/^\d{4}-\d{2}-\d{2}$/',
                'date_format:Y-m-d',
                'after_or_equal:1900-01-01',
                'before_or_equal:today',
            ],
            'patient.gender' => ['nullable', Rule::in(['Femenino', 'Masculino', 'Otro'])],
            'patient.blood_type' => ['nullable', Rule::in(['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'])],
            'patient.address' => ['nullable', 'string', 'max:255'],
            'patient.emergency_contact_name' => ['nullable', 'string', 'max:150'],
            'patient.emergency_contact_phone' => ['nullable', 'string', 'max:30'],
            'patient.allergies' => ['nullable', 'string', 'max:2000'],
            'patient.medical_notes' => ['nullable', 'string', 'max:5000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'patient.birth_date.regex' => 'La fecha de nacimiento debe tener un año de 4 dígitos (AAAA-MM-DD).',
            'patient.birth_date.date_format' => 'La fecha de nacimiento debe usar el formato AAAA-MM-DD.',
        ];
    }
}
