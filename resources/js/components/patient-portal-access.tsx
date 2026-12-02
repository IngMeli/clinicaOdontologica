import { router, useForm } from '@inertiajs/react';
import { KeyRound, Loader2, Mail, UserRound } from 'lucide-react';
import { useState } from 'react';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Patient } from '@/types';

type Props = {
    patient: Patient;
    canManage: boolean;
};

type DialogMode = 'create' | 'password' | null;

export function PatientPortalAccess({ patient, canManage }: Props) {
    const [mode, setMode] = useState<DialogMode>(null);
    const [toggling, setToggling] = useState(false);
    const user = patient.user;

    const createForm = useForm({
        email: patient.email ?? '',
        password: '',
        password_confirmation: '',
    });

    const passwordForm = useForm({
        password: '',
        password_confirmation: '',
    });

    const createAccess = () => {
        createForm.post(`/pacientes/${patient.id}/acceso`, {
            preserveScroll: true,
            onSuccess: () => {
                createForm.reset('password', 'password_confirmation');
                setMode(null);
            },
        });
    };

    const resetPassword = () => {
        passwordForm.put(`/pacientes/${patient.id}/acceso/password`, {
            preserveScroll: true,
            onSuccess: () => {
                passwordForm.reset();
                setMode(null);
            },
        });
    };

    const toggleAccess = () => {
        if (!user) {
            return;
        }

        router.patch(
            `/pacientes/${patient.id}/acceso`,
            { active: !user.active },
            {
                preserveScroll: true,
                onStart: () => setToggling(true),
                onFinish: () => setToggling(false),
            },
        );
    };

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <UserRound className="size-4" />
                        Acceso al portal
                    </CardTitle>
                    <CardDescription>
                        Cuenta con la que el paciente puede iniciar sesión y
                        consultar su historial.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    {user ? (
                        <>
                            <p className="flex items-center gap-2">
                                <Mail className="size-4 text-muted-foreground" />
                                {user.email}
                            </p>
                            <div className="flex flex-wrap items-center gap-2">
                                <span
                                    className={
                                        user.active
                                            ? 'inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400'
                                            : 'inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground'
                                    }
                                >
                                    {user.active
                                        ? 'Acceso activo'
                                        : 'Acceso desactivado'}
                                </span>
                            </div>
                            {canManage && (
                                <div className="flex flex-wrap gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setMode('password')}
                                    >
                                        <KeyRound className="size-4" />
                                        Restablecer contraseña
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={toggleAccess}
                                        disabled={toggling}
                                    >
                                        {toggling && (
                                            <Loader2 className="size-4 animate-spin" />
                                        )}
                                        {user.active
                                            ? 'Desactivar acceso'
                                            : 'Activar acceso'}
                                    </Button>
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            <p className="text-muted-foreground">
                                Este paciente todavía no tiene una cuenta para
                                el portal.
                            </p>
                            {canManage && (
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={() => setMode('create')}
                                >
                                    <UserRound className="size-4" />
                                    Crear acceso
                                </Button>
                            )}
                        </>
                    )}
                </CardContent>
            </Card>

            <Dialog
                open={mode === 'create'}
                onOpenChange={(open) => !open && setMode(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Crear acceso al portal</DialogTitle>
                        <DialogDescription>
                            Se creará una cuenta con rol Paciente vinculada a
                            esta ficha clínica.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="portal_email">
                                Correo electrónico *
                            </Label>
                            <Input
                                id="portal_email"
                                type="email"
                                value={createForm.data.email}
                                onChange={(event) =>
                                    createForm.setData(
                                        'email',
                                        event.target.value,
                                    )
                                }
                                aria-invalid={Boolean(createForm.errors.email)}
                            />
                            {createForm.errors.email && (
                                <p className="text-xs text-destructive">
                                    {createForm.errors.email}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="portal_password">
                                Contraseña *
                            </Label>
                            <PasswordInput
                                id="portal_password"
                                value={createForm.data.password}
                                onChange={(event) =>
                                    createForm.setData(
                                        'password',
                                        event.target.value,
                                    )
                                }
                                aria-invalid={Boolean(
                                    createForm.errors.password,
                                )}
                            />
                            {createForm.errors.password && (
                                <p className="text-xs text-destructive">
                                    {createForm.errors.password}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="portal_password_confirmation">
                                Confirmar contraseña
                            </Label>
                            <PasswordInput
                                id="portal_password_confirmation"
                                value={
                                    createForm.data.password_confirmation
                                }
                                onChange={(event) =>
                                    createForm.setData(
                                        'password_confirmation',
                                        event.target.value,
                                    )
                                }
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setMode(null)}
                            disabled={createForm.processing}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="button"
                            onClick={createAccess}
                            disabled={createForm.processing}
                        >
                            {createForm.processing && (
                                <Loader2 className="size-4 animate-spin" />
                            )}
                            Crear acceso
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog
                open={mode === 'password'}
                onOpenChange={(open) => !open && setMode(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Restablecer contraseña</DialogTitle>
                        <DialogDescription>
                            Define una nueva contraseña para el acceso al
                            portal de este paciente.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="portal_new_password">
                                Nueva contraseña *
                            </Label>
                            <PasswordInput
                                id="portal_new_password"
                                value={passwordForm.data.password}
                                onChange={(event) =>
                                    passwordForm.setData(
                                        'password',
                                        event.target.value,
                                    )
                                }
                                aria-invalid={Boolean(
                                    passwordForm.errors.password,
                                )}
                            />
                            {passwordForm.errors.password && (
                                <p className="text-xs text-destructive">
                                    {passwordForm.errors.password}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="portal_new_password_confirmation">
                                Confirmar contraseña
                            </Label>
                            <PasswordInput
                                id="portal_new_password_confirmation"
                                value={
                                    passwordForm.data.password_confirmation
                                }
                                onChange={(event) =>
                                    passwordForm.setData(
                                        'password_confirmation',
                                        event.target.value,
                                    )
                                }
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setMode(null)}
                            disabled={passwordForm.processing}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="button"
                            onClick={resetPassword}
                            disabled={passwordForm.processing}
                        >
                            {passwordForm.processing && (
                                <Loader2 className="size-4 animate-spin" />
                            )}
                            Guardar contraseña
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
