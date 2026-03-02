import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      position="bottom-right"
      toastOptions={{
        duration: 4000,
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-slate-800 group-[.toaster]:text-white group-[.toaster]:border-slate-700 group-[.toaster]:shadow-3 w-[360px] p-4 rounded-md font-sans text-[14px] leading-5",
          description: "group-[.toast]:text-slate-300 text-[13px] mt-1",
          actionButton: "group-[.toast]:bg-primary-600 group-[.toast]:text-white font-semibold rounded-sm",
          cancelButton: "group-[.toast]:bg-slate-700 group-[.toast]:text-slate-200 border border-slate-600 font-semibold rounded-sm",
          error: "group-[.toaster]:bg-danger-600 group-[.toaster]:text-white group-[.toaster]:border-danger-700",
          success: "group-[.toaster]:bg-success-600 group-[.toaster]:text-white group-[.toaster]:border-success-700",
          warning: "group-[.toaster]:bg-warning-500 group-[.toaster]:text-slate-900 group-[.toaster]:border-warning-600",
        },
      }}
      pauseWhenPageIsHidden
      {...props}
    />
  );
};

export { Toaster, toast };
