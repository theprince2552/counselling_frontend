export const Button = ({
  children,
  className = "",
  variant = "primary",
  type = "button",
  loading = false,
  as: Component = "button",
  ...props
}) => {
  const styles = {
    primary:
      "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20 hover:-translate-y-0.5 hover:shadow-sky-500/30",
    secondary:
      "border border-slate-600/60 bg-white/5 text-slate-100 hover:bg-white/10 hover:-translate-y-0.5",
    ghost: "text-slate-200 hover:bg-white/10",
  };

  return (
    <Component
      type={Component === "button" ? type : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`}
      disabled={
        Component === "button" ? loading || props.disabled : props.disabled
      }
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      )}
      {children}
    </Component>
  );
};
