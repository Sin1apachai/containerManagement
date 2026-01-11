export default function BackgroundEffects() {
    return (
        <>
            {/* Gradient Background */}
            <div
                className="fixed top-[-50%] left-[-50%] w-[200%] h-[200%] pointer-events-none z-0 animate-gradient-shift"
                style={{
                    background: `
            radial-gradient(circle at 30% 20%, hsla(250, 70%, 65%, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 70% 80%, hsla(280, 60%, 60%, 0.15) 0%, transparent 50%)
          `
                }}
            />

            {/* Grid Background */}
            <div
                className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-30"
                style={{
                    backgroundImage: `
            linear-gradient(hsl(var(--color-border)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--color-border)) 1px, transparent 1px)
          `,
                    backgroundSize: '50px 50px'
                }}
            />
        </>
    );
}
