import { usePageLoadingContext } from "../contexts/PageLoadingContext";

export default function PageLoader() {
  const { pageLoading } = usePageLoadingContext();

  return (
    <div
      className={` ${pageLoading ? "flex" : "hidden"} fixed inset-0 z-[9999] items-center justify-center bg-white/70 backdrop-blur-sm`}
    >
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-gray-300 border-t-sky-600" />
    </div>
  );
}
