type AdminBoxProps = {
    title: string;
    value: string | number;
    variant?: "primary" | "success" | "warning" | "danger" | "default";
};

export default function AdminBox({
    title,
    value,
    variant = "primary",
}: AdminBoxProps) {
    const variantClass = {
        primary: "bg-primary",
        success: "bg-success",
        warning: "bg-warning",
        danger: "bg-danger",
        default: "bg-default text-black",
    }[variant];

    return (
        <div className={`${variantClass} text-white p-6 rounded-lg shadow`}>
            <p className="text-sm opacity-80">{title}</p>
            <h3 className="text-2xl font-bold">{value}</h3>
        </div>
    );
}
