<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>@yield('title') · {{ config('app.name', 'Clínica Odontológica') }}</title>
        <link rel="icon" href="/favicon.ico" sizes="any">
        <style>
            :root {
                color-scheme: light dark;
                --background: #f8fafc;
                --foreground: #0f172a;
                --muted: #64748b;
                --card: #ffffff;
                --border: #e2e8f0;
                --primary: #0d9488;
                --primary-foreground: #ffffff;
            }

            @media (prefers-color-scheme: dark) {
                :root {
                    --background: #0b1220;
                    --foreground: #e2e8f0;
                    --muted: #94a3b8;
                    --card: #111a2b;
                    --border: #1e293b;
                    --primary: #2dd4bf;
                    --primary-foreground: #042f2e;
                }
            }

            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 1.5rem;
                background: var(--background);
                color: var(--foreground);
                font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
                line-height: 1.5;
            }

            .card {
                width: 100%;
                max-width: 30rem;
                background: var(--card);
                border: 1px solid var(--border);
                border-radius: 1rem;
                padding: 2.5rem 2rem;
                text-align: center;
                box-shadow: 0 20px 45px -25px rgba(15, 23, 42, 0.35);
            }

            .brand {
                display: inline-flex;
                align-items: center;
                gap: 0.5rem;
                font-weight: 600;
                font-size: 0.875rem;
                letter-spacing: 0.02em;
                color: var(--muted);
                margin-bottom: 1.5rem;
            }

            .brand svg {
                width: 1.25rem;
                height: 1.25rem;
                color: var(--primary);
            }

            .code {
                font-size: 3.5rem;
                font-weight: 800;
                letter-spacing: -0.04em;
                margin: 0;
                color: var(--primary);
                line-height: 1;
            }

            h1 {
                font-size: 1.375rem;
                margin: 1rem 0 0.5rem;
            }

            p {
                margin: 0;
                color: var(--muted);
                font-size: 0.95rem;
            }

            .actions {
                margin-top: 2rem;
                display: flex;
                flex-wrap: wrap;
                gap: 0.75rem;
                justify-content: center;
            }

            .button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 0.625rem 1.25rem;
                border-radius: 0.625rem;
                font-size: 0.9rem;
                font-weight: 600;
                text-decoration: none;
                transition: opacity 0.15s ease;
            }

            .button:hover {
                opacity: 0.88;
            }

            .button-primary {
                background: var(--primary);
                color: var(--primary-foreground);
            }

            .button-secondary {
                border: 1px solid var(--border);
                color: var(--foreground);
            }
        </style>
    </head>
    <body>
        <main class="card">
            <div class="brand">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 5.5c-1.5-2-4-2.5-5.5-1S5 8 6 10c.8 1.6 1 3 1.2 5 .1 1.5.6 3 1.8 3 1.5 0 1.6-2 2-4 .2-1 .6-1.5 1-1.5s.8.5 1 1.5c.4 2 .5 4 2 4 1.2 0 1.7-1.5 1.8-3 .2-2 .4-3.4 1.2-5 1-2 .5-4-1-5.5S13.5 3.5 12 5.5Z"/>
                </svg>
                {{ config('app.name', 'Clínica Odontológica') }}
            </div>

            <p class="code">@yield('code')</p>
            <h1>@yield('title')</h1>
            <p>@yield('message')</p>

            <div class="actions">
                @auth
                    <a class="button button-primary" href="{{ route('dashboard') }}">Ir al inicio</a>
                @else
                    <a class="button button-primary" href="{{ route('login') }}">Iniciar sesión</a>
                @endauth

                @if (request()->headers->get('referer'))
                    <a class="button button-secondary" href="{{ request()->headers->get('referer') }}">Volver</a>
                @else
                    <a class="button button-secondary" href="{{ url('/') }}">Ir al inicio</a>
                @endif
            </div>
        </main>
    </body>
</html>
