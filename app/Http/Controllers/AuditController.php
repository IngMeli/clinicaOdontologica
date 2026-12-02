<?php

namespace App\Http\Controllers;

use App\Models\AccessLog;
use App\Models\LoginAttempt;
use App\Models\PageVisitCounter;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Activitylog\Models\Activity;

class AuditController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('audit/index', [
            'totals' => $this->totals(),
            'loginAttempts' => LoginAttempt::query()
                ->with('user')
                ->latest('created_at')
                ->limit(30)
                ->get(),
            'recentAccess' => AccessLog::query()
                ->with('user')
                ->latest('created_at')
                ->limit(20)
                ->get(),
            'actionLog' => $this->actionLog(30),
            'topResources' => $this->topResources(),
            'topPages' => PageVisitCounter::query()
                ->orderByDesc('count')
                ->limit(10)
                ->get(),
        ]);
    }

    public function print(): Response
    {
        return Inertia::render('audit/print', [
            'generatedAt' => now()->toIso8601String(),
            'totals' => $this->totals(),
            'loginAttempts' => LoginAttempt::query()
                ->with('user')
                ->latest('created_at')
                ->get(),
            'accessLogs' => AccessLog::query()
                ->with('user')
                ->latest('created_at')
                ->get(),
            'actionLog' => $this->actionLog(),
            'topResources' => $this->topResources(),
            'topPages' => PageVisitCounter::query()
                ->orderByDesc('count')
                ->get(),
        ]);
    }

    /**
     * @return array<string, int>
     */
    private function totals(): array
    {
        return [
            'login_attempts' => LoginAttempt::count(),
            'failed_attempts' => LoginAttempt::where('successful', false)->count(),
            'unique_ips' => LoginAttempt::query()
                ->whereNotNull('ip_address')
                ->distinct()
                ->count('ip_address'),
            'access_logs' => AccessLog::count(),
            'actions' => Activity::count(),
            'page_visits' => (int) PageVisitCounter::sum('count'),
        ];
    }

    /**
     * @return Collection<int, array<string, mixed>>
     */
    private function actionLog(?int $limit = null): Collection
    {
        return Activity::query()
            ->with('causer')
            ->latest('created_at')
            ->when($limit !== null, fn (Builder $query) => $query->limit($limit))
            ->get()
            ->map(function (Activity $activity): array {
                $causer = $activity->causer;

                return [
                    'id' => $activity->id,
                    'log_name' => $activity->log_name,
                    'description' => $activity->description,
                    'event' => $activity->event,
                    'subject_type' => $activity->subject_type
                        ? class_basename($activity->subject_type)
                        : null,
                    'subject_id' => $activity->subject_id,
                    'causer' => $causer instanceof User
                        ? ['name' => $causer->name, 'email' => $causer->email]
                        : null,
                    'properties' => $activity->properties?->toArray() ?? [],
                    'created_at' => $activity->created_at?->toIso8601String(),
                ];
            });
    }

    /**
     * @return Collection<int, array<string, mixed>>
     */
    private function topResources(): Collection
    {
        return AccessLog::query()
            ->selectRaw('route_name, COUNT(*) as total')
            ->whereNotNull('route_name')
            ->groupBy('route_name')
            ->orderByDesc('total')
            ->get();
    }
}
