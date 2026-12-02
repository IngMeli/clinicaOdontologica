<?php

namespace Tests\Feature\Admin;

use App\Enums\RoleName;
use App\Models\Patient;
use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class PatientPortalAccessTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(RolesAndPermissionsSeeder::class);
    }

    public function test_admin_creates_user_with_full_patient_profile(): void
    {
        $admin = $this->userWithRole(RoleName::Administrador);

        $this->actingAs($admin)
            ->post(route('admin.users.store'), [
                'name' => 'Juan Pérez',
                'email' => 'juan@example.com',
                'phone' => '71234567',
                'password' => 'password',
                'password_confirmation' => 'password',
                'roles' => [RoleName::Paciente->value],
                'patient' => [
                    'first_name' => 'Juan',
                    'last_name' => 'Pérez',
                    'ci' => '1234567',
                    'birth_date' => '1990-05-10',
                    'gender' => 'Masculino',
                    'blood_type' => 'O+',
                    'address' => 'Zona central',
                    'emergency_contact_name' => 'Ana Pérez',
                    'emergency_contact_phone' => '76543210',
                    'allergies' => 'Penicilina',
                    'medical_notes' => 'Sin antecedentes relevantes.',
                ],
            ])
            ->assertRedirect(route('admin.users.index'));

        $user = User::query()->where('email', 'juan@example.com')->firstOrFail();

        $this->assertTrue($user->hasRole(RoleName::Paciente->value));
        $this->assertDatabaseHas('patients', [
            'user_id' => $user->id,
            'first_name' => 'Juan',
            'last_name' => 'Pérez',
            'ci' => '1234567',
            'birth_date' => '1990-05-10',
            'gender' => 'Masculino',
            'blood_type' => 'O+',
            'allergies' => 'Penicilina',
        ]);
    }

    public function test_creating_patient_user_links_existing_patient_instead_of_duplicating(): void
    {
        $admin = $this->userWithRole(RoleName::Administrador);
        $patient = Patient::factory()->create([
            'ci' => '99887766',
            'email' => 'existente@example.com',
            'user_id' => null,
        ]);

        $this->actingAs($admin)
            ->post(route('admin.users.store'), [
                'name' => 'Paciente Existente',
                'email' => 'existente@example.com',
                'password' => 'password',
                'password_confirmation' => 'password',
                'roles' => [RoleName::Paciente->value],
                'patient' => [
                    'ci' => '99887766',
                ],
            ])
            ->assertRedirect(route('admin.users.index'));

        $user = User::query()->where('email', 'existente@example.com')->firstOrFail();

        $this->assertSame(1, Patient::query()->where('ci', '99887766')->count());
        $this->assertSame($user->id, $patient->fresh()->user_id);
    }

    public function test_admin_creates_portal_access_for_an_existing_patient(): void
    {
        $admin = $this->userWithRole(RoleName::Administrador);
        $patient = Patient::factory()->create([
            'email' => 'paciente@example.com',
            'user_id' => null,
        ]);

        $this->actingAs($admin)
            ->post(route('patients.access.store', $patient), [
                'email' => 'acceso@example.com',
                'password' => 'password',
                'password_confirmation' => 'password',
            ])
            ->assertRedirect();

        $user = User::query()->where('email', 'acceso@example.com')->firstOrFail();

        $this->assertTrue($user->hasRole(RoleName::Paciente->value));
        $this->assertSame($user->id, $patient->fresh()->user_id);

        $this->actingAs($admin)
            ->patch(route('patients.access.update', $patient), ['active' => false])
            ->assertRedirect();

        $this->assertFalse($user->fresh()->active);

        $this->actingAs($admin)
            ->put(route('patients.access.password', $patient), [
                'password' => 'nueva-clave',
                'password_confirmation' => 'nueva-clave',
            ])
            ->assertRedirect();

        $this->assertTrue(Hash::check('nueva-clave', $user->fresh()->password));
    }

    public function test_secretary_cannot_create_portal_access(): void
    {
        $secretary = $this->userWithRole(RoleName::Secretaria);
        $patient = Patient::factory()->create(['user_id' => null]);

        $this->actingAs($secretary)
            ->post(route('patients.access.store', $patient), [
                'email' => 'no-autorizado@example.com',
                'password' => 'password',
                'password_confirmation' => 'password',
            ])
            ->assertForbidden();

        $this->assertNull($patient->fresh()->user_id);
    }

    public function test_removing_patient_role_unlinks_clinical_record_without_deleting_it(): void
    {
        $admin = $this->userWithRole(RoleName::Administrador);
        $user = User::factory()->create(['active' => true]);
        $user->assignRole(RoleName::Paciente->value);
        $patient = Patient::factory()->create(['user_id' => $user->id]);

        $this->actingAs($admin)
            ->put(route('admin.users.update', $user), [
                'name' => $user->name,
                'email' => $user->email,
                'roles' => [RoleName::Secretaria->value],
                'active' => true,
            ])
            ->assertRedirect(route('admin.users.index'));

        $this->assertNull($patient->fresh()->user_id);
        $this->assertDatabaseHas('patients', ['id' => $patient->id]);
    }

    private function userWithRole(RoleName $role): User
    {
        $user = User::factory()->create(['active' => true]);
        $user->assignRole($role->value);

        return $user;
    }
}
