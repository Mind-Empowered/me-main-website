import { useState, useRef, useEffect } from "react";
import { FaFilter, FaTimes } from "react-icons/fa";

const SCHEDULE_OPTIONS = ["All", "Ongoing", "Upcoming", "Completed"];

const AdminFilterMenu = ({
  scheduleFilter,
  onScheduleChange,
  statusFilter,
  onStatusChange,
  statusOptions = [],
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const activeCount =
    (scheduleFilter !== "All" ? 1 : 0) + (statusFilter !== "All" ? 1 : 0);

  const activeStatusLabel =
    statusOptions.find((s) => s.value === statusFilter)?.label || statusFilter;

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const resetAll = () => {
    onScheduleChange("All");
    onStatusChange("All");
  };

  return (
    <div ref={containerRef} className="relative mt-5 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition shadow-sm ${
          open || activeCount > 0
            ? "bg-[#C1622A] text-white border-[#C1622A]"
            : "bg-white text-gray-700 border-gray-200 hover:border-[#C1622A] hover:text-[#C1622A]"
        }`}
      >
        <FaFilter size={12} />
        <span>Filters</span>
        {activeCount > 0 && (
          <span className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#C1622A] text-xs font-bold">
            {activeCount}
          </span>
        )}
      </button>

      {/* Active filter summary pills */}
      {scheduleFilter !== "All" && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 shadow-sm">
          Schedule: <strong className="text-[#C1622A]">{scheduleFilter}</strong>
          <button
            type="button"
            onClick={() => onScheduleChange("All")}
            aria-label="Clear schedule filter"
            className="text-gray-400 hover:text-gray-700"
          >
            <FaTimes size={10} />
          </button>
        </span>
      )}

      {statusFilter !== "All" && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 shadow-sm">
          Status: <strong className="text-[#C1622A]">{activeStatusLabel}</strong>
          <button
            type="button"
            onClick={() => onStatusChange("All")}
            aria-label="Clear status filter"
            className="text-gray-400 hover:text-gray-700"
          >
            <FaTimes size={10} />
          </button>
        </span>
      )}

      {activeCount > 0 && (
        <button
          type="button"
          onClick={resetAll}
          className="text-xs font-semibold text-gray-500 hover:text-[#C1622A] underline px-1"
        >
          Clear all
        </button>
      )}

      {/* Dropdown Panel */}
      {open && (
        <div className="absolute left-0 top-full mt-2 z-30 w-[min(92vw,380px)] bg-white rounded-2xl border border-gray-200 shadow-xl p-4 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
            <span className="text-sm font-bold text-gray-800">Filter Options</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close filters"
              className="text-gray-400 hover:text-gray-700 p-1 rounded-lg"
            >
              <FaTimes size={13} />
            </button>
          </div>

          {/* Schedule */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Schedule
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SCHEDULE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onScheduleChange(opt)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
                    scheduleFilter === opt
                      ? "bg-[#C1622A] text-white border-[#C1622A]"
                      : "bg-[#FAF6F1] text-gray-600 border-gray-200 hover:border-[#C1622A] hover:text-[#C1622A]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Status
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["All", ...statusOptions.map((s) => s.value)].map((val) => {
                const label =
                  val === "All"
                    ? "All"
                    : statusOptions.find((x) => x.value === val)?.label || val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onStatusChange(val)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
                      statusFilter === val
                        ? "bg-[#C1622A] text-white border-[#C1622A]"
                        : "bg-[#FAF6F1] text-gray-600 border-gray-200 hover:border-[#C1622A] hover:text-[#C1622A]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeCount > 0 && (
            <div className="pt-2 border-t border-gray-100 flex justify-end">
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-semibold text-[#C1622A] hover:underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminFilterMenu;
