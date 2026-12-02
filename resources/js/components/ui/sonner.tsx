import { useFlashToast } from '@/hooks/use-flash-toast';
import { usePreferences } from '@/hooks/use-preferences';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

function Toaster({ ...props }: ToasterProps) {
    const { resolvedMode } = usePreferences();

    useFlashToast();

    return (
        <Sonner
            theme={resolvedMode}
            className="toaster group"
            position="bottom-right"
            style={
                {
                    '--normal-bg': 'var(--popover)',
                    '--normal-text': 'var(--popover-foreground)',
                    '--normal-border': 'var(--border)',
                } as React.CSSProperties
            }
            {...props}
        />
    );
}

export { Toaster };
