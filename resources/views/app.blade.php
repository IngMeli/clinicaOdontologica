<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to apply the saved theme before the first render --}}
        <script>
            (function() {
                try {
                    const stored = JSON.parse(localStorage.getItem('clinica.preferences') || '{}');
                    const mode = stored.theme_mode || 'auto';
                    const segment = stored.theme_segment || 'adultos';
                    const contrast = stored.high_contrast ? 'high' : 'normal';
                    const fontScale = stored.font_scale || 100;
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    const isDark = mode === 'dark' || (mode === 'auto' && prefersDark);

                    document.documentElement.classList.toggle('dark', isDark);
                    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
                    document.documentElement.dataset.segment = segment;
                    document.documentElement.dataset.contrast = contrast;
                    document.documentElement.style.setProperty('--font-scale', String(fontScale / 100));
                } catch (error) {
                    // Si el almacenamiento no está disponible, se usa el tema del sistema.
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
