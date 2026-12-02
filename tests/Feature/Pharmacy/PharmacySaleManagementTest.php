<?php

namespace Tests\Feature\Pharmacy;

use App\Enums\RoleName;
use App\Models\Patient;
use App\Models\PharmacySale;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PharmacySaleManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(RolesAndPermissionsSeeder::class);
    }

    public function test_secretary_can_view_but_not_sell_in_pharmacy(): void
    {
        $secretary = $this->userWithRole(RoleName::Secretaria);
        $patient = Patient::factory()->create();
        $product = Product::factory()->create([
            'stock' => 10,
            'sale_price' => 20,
            'active' => true,
        ]);

        $this->actingAs($secretary)
            ->get(route('pharmacy-sales.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('pharmacy-sales/index')
                ->where('can.create', false)
                ->has('sales.data')
                ->has('metrics'));

        $this->actingAs($secretary)
            ->get(route('pharmacy-sales.create'))
            ->assertForbidden();

        $this->actingAs($secretary)
            ->post(route('pharmacy-sales.store'), [
                'patient_id' => $patient->id,
                'discount' => 5,
                'items' => [
                    ['product_id' => $product->id, 'quantity' => 2],
                ],
            ])
            ->assertForbidden();

        $this->assertSame(0, PharmacySale::query()->count());
        $this->assertSame(10, $product->fresh()->stock);
    }

    public function test_pharmacy_manager_can_sell_and_cancel_sales(): void
    {
        $pharmacist = $this->userWithRole(RoleName::EncargadoFarmacia);
        $patient = Patient::factory()->create();
        $product = Product::factory()->create([
            'stock' => 10,
            'sale_price' => 20,
            'active' => true,
        ]);

        $this->actingAs($pharmacist)
            ->get(route('pharmacy-sales.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('pharmacy-sales/index')
                ->where('can.create', true));

        $this->actingAs($pharmacist)
            ->get(route('pharmacy-sales.create'))
            ->assertOk();

        $this->actingAs($pharmacist)
            ->post(route('pharmacy-sales.store'), [
                'patient_id' => $patient->id,
                'items' => [
                    ['product_id' => $product->id, 'quantity' => 1],
                ],
            ])
            ->assertRedirect();

        $sale = PharmacySale::query()->firstOrFail();

        $this->assertSame('completada', $sale->status);
        $this->assertSame(9, $product->fresh()->stock);
        $this->assertDatabaseHas('payments', [
            'payable_id' => $sale->id,
            'type' => 'farmacia',
            'status' => 'pagado',
        ]);
        $this->assertDatabaseHas('receipts', [
            'pharmacy_sale_id' => $sale->id,
            'amount' => 20,
        ]);

        $this->actingAs($pharmacist)
            ->patch(route('pharmacy-sales.cancel', $sale))
            ->assertRedirect();

        $this->assertSame('anulada', $sale->fresh()->status);
        $this->assertSame(10, $product->fresh()->stock);
    }

    public function test_sale_is_rejected_when_stock_is_insufficient(): void
    {
        $pharmacist = $this->userWithRole(RoleName::EncargadoFarmacia);
        $product = Product::factory()->create(['stock' => 1, 'active' => true]);

        $this->actingAs($pharmacist)
            ->post(route('pharmacy-sales.store'), [
                'items' => [
                    ['product_id' => $product->id, 'quantity' => 2],
                ],
            ])
            ->assertSessionHasErrors('items');

        $this->assertSame(1, $product->fresh()->stock);
        $this->assertSame(0, PharmacySale::query()->count());
    }

    public function test_admin_can_view_but_not_sell_in_pharmacy(): void
    {
        $admin = $this->userWithRole(RoleName::Administrador);
        $product = Product::factory()->create([
            'stock' => 10,
            'sale_price' => 20,
            'active' => true,
        ]);

        $this->actingAs($admin)
            ->get(route('pharmacy-sales.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('pharmacy-sales/index')
                ->where('can.create', false));

        $this->actingAs($admin)
            ->get(route('pharmacy-sales.create'))
            ->assertForbidden();

        $this->actingAs($admin)
            ->post(route('pharmacy-sales.store'), [
                'items' => [
                    ['product_id' => $product->id, 'quantity' => 1],
                ],
            ])
            ->assertForbidden();

        $this->assertSame(0, PharmacySale::query()->count());
        $this->assertSame(10, $product->fresh()->stock);
    }

    public function test_manager_cannot_access_pharmacy_sales(): void
    {
        $manager = $this->userWithRole(RoleName::Encargado);
        $sale = PharmacySale::factory()->create();

        $this->actingAs($manager)
            ->get(route('pharmacy-sales.index'))
            ->assertForbidden();

        $this->actingAs($manager)
            ->get(route('pharmacy-sales.create'))
            ->assertForbidden();

        $this->actingAs($manager)
            ->patch(route('pharmacy-sales.cancel', $sale))
            ->assertForbidden();
    }

    public function test_doctor_cannot_access_pharmacy_sales(): void
    {
        $doctor = $this->userWithRole(RoleName::Doctor);

        $this->actingAs($doctor)
            ->get(route('pharmacy-sales.index'))
            ->assertForbidden();
    }

    private function userWithRole(RoleName $role): User
    {
        $user = User::factory()->create(['active' => true]);
        $user->assignRole($role->value);

        return $user;
    }
}
