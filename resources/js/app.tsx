import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { PreferencesProvider } from '@/hooks/use-preferences';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';
import type { Preferences } from '@/types';

const appName = import.meta.env.VITE_APP_NAME || 'Clínica Odontológica';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app, { page }) {
        const preferences = (
            page.props as { preferences?: Partial<Preferences> | null }
        ).preferences;

        return (
            <PreferencesProvider initialPreferences={preferences}>
                <TooltipProvider delayDuration={0}>
                    {app}
                    <Toaster />
                </TooltipProvider>
            </PreferencesProvider>
        );
    },
    progress: {
        color: '#0f766e',
    },
});
