import clsx from "clsx";

type Variant = "primary" | "success" | "warning" | "danger" | "default";

export default function Button({
    children,
    variant = "primary",
    className,
}: {
    children: React.ReactNode;
    variant?: Variant;
    className?: string;
}) {
    return (
        <button
            className={clsx(
                "px-4 py-2 rounded-md text-white transition",
                {
                    primary: "bg-primary hover:opacity-90",
                    success: "bg-success hover:opacity-90",
                    warning: "bg-warning hover:opacity-90",
                    danger: "bg-danger hover:opacity-90",
                    default: "bg-default text-black",
                }[variant],
                className
            )}
        >
            {children}
        </button>
    );
}
