import { Check, Contrast, Monitor, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePreferences } from '@/hooks/use-preferences';
import { cn } from '@/lib/utils';
import type { ThemeMode } from '@/types';

const modes: {
    value: ThemeMode;
    label: string;
    icon: typeof Sun;
}[] = [
    { value: 'light', label: 'Claro', icon: Sun },
    { value: 'dark', label: 'Oscuro', icon: Moon },
    { value: 'auto', label: 'Automático', icon: Monitor },
];

export function ThemeToggle({ className }: { className?: string }) {
    const { preferences, resolvedMode, setMode, toggleHighContrast } =
        usePreferences();

    const TriggerIcon =
        preferences.theme_mode === 'auto'
            ? resolvedMode === 'dark'
                ? Moon
                : Sun
            : preferences.theme_mode === 'dark'
              ? Moon
              : Sun;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className={cn('size-9', className)}
                    aria-label="Cambiar tema de la interfaz"
                >
                    <TriggerIcon className="size-5" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Tema</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {modes.map((mode) => (
                    <DropdownMenuItem
                        key={mode.value}
                        onClick={() => setMode(mode.value)}
                    >
                        <mode.icon className="size-4" />
                        {mode.label}
                        {preferences.theme_mode === mode.value && (
                            <Check className="ml-auto size-4" />
                        )}
                    </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                    checked={preferences.high_contrast}
                    onCheckedChange={toggleHighContrast}
                >
                    <Contrast className="size-4" />
                    Alto contraste
                </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
