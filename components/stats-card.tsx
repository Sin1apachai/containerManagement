import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: number;
    icon: LucideIcon;
    iconColor: 'primary' | 'info' | 'success' | 'warning';
    details: Array<{ label: string; type: 'success' | 'warning' | 'muted' }>;
}

const iconColors = {
    primary: 'from-[hsl(250,70%,65%,0.2)] to-[hsl(280,60%,60%,0.1)] text-[hsl(250,70%,65%)]',
    info: 'from-[hsl(199,89%,48%,0.2)] to-[hsl(199,89%,48%,0.1)] text-[hsl(199,89%,48%)]',
    success: 'from-[hsl(142,71%,45%,0.2)] to-[hsl(142,71%,45%,0.1)] text-[hsl(142,71%,45%)]',
    warning: 'from-[hsl(38,92%,50%,0.2)] to-[hsl(38,92%,50%,0.1)] text-[hsl(38,92%,50%)]',
};

const detailColors = {
    success: 'text-[hsl(var(--color-success))]',
    warning: 'text-[hsl(var(--color-warning))]',
    muted: 'text-[hsl(var(--color-text-tertiary))]',
};

export default function StatsCard({ title, value, icon: Icon, iconColor, details }: StatsCardProps) {
    return (
        <div className="bg-[hsl(var(--color-surface))] backdrop-blur-xl border border-[hsl(var(--color-border))] rounded-xl p-6 flex gap-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
            {/* Animated top border */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[hsl(250,70%,65%)] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

            {/* Icon */}
            <div className={`w-15 h-15 rounded-lg bg-gradient-to-br ${iconColors[iconColor]} flex items-center justify-center flex-shrink-0`}>
                <Icon size={24} />
            </div>

            {/* Content */}
            <div className="flex-1">
                <h3 className="text-sm font-medium text-[hsl(var(--color-text-secondary))] mb-1">
                    {title}
                </h3>
                <div className="text-3xl font-bold text-[hsl(var(--color-text-primary))] mb-2">
                    {value}
                </div>
                <div className="flex gap-4 text-sm">
                    {details.map((detail, index) => (
                        <span key={index} className={detailColors[detail.type]}>
                            {detail.label}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
