/** Kelas bersama untuk kontrol native, selaras dengan components/ui/input. */
const controlClass =
    'w-full min-w-0 rounded-md border border-input bg-card px-3 text-base transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm';

export const selectClass = `flex h-10 py-1 ${controlClass}`;

export const textareaClass = `flex min-h-20 py-2 ${controlClass}`;
