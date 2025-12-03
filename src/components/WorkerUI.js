import React, { useEffect, useMemo, useRef, useState } from "react";

const branches = [
  {
    id: "main",
    name: "Main Branch",
    workers: [
      { id: "anjali", name: "Anjali", job: "Hair Stylist" },
      { id: "pooja", name: "Pooja", job: "Hair Color Specialist" },
      { id: "riya", name: "Riya", job: "Makeup Artist" },
      { id: "sneha", name: "Sneha", job: "Nail Artist" },
      { id: "kajal", name: "Kajal", job: "Facial & Skin Expert" },
    ],
  },
  {
    id: "studio",
    name: "Studio Branch",
    workers: [
      { id: "simran", name: "Simran", job: "Spa & Massage Therapist" },
      { id: "sana", name: "Sana", job: "Bridal Makeup Artist" },
      { id: "tina", name: "Tina", job: "Pedicure / Manicure Expert" },
      { id: "shivani", name: "Shivani", job: "Skin Treatment Specialist" },
    ],
  },
];

export default function WorkerUI({
  selectedBranch,
  onBranchChange,
  selectedWorker,
  onWorkerChange,
}) {
  const [openBranchList, setOpenBranchList] = useState(false);
  const [openWorkerList, setOpenWorkerList] = useState(false);

  const branchRef = useRef(null);
  const workerRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (branchRef.current && !branchRef.current.contains(e.target)) {
        setOpenBranchList(false);
      }
      if (workerRef.current && !workerRef.current.contains(e.target)) {
        setOpenWorkerList(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const branchWorkers = useMemo(
    () => branches.find((b) => b.id === selectedBranch?.id)?.workers || [],
    [selectedBranch]
  );

  return (
    <div className="w-full bg-background text-heading p-6 pb-4 rounded-2xl border border-gray-200 relative">
      <h1 className="text-2xl font-head text-heading mb-4">Select Branch & Worker</h1>

      {/* Branch */}
      <div className="mb-5 relative" ref={branchRef}>
        <label className="block font-semibold font-desc ms-2 mb-2">Branch</label>
        <button
          onClick={() => {
            setOpenBranchList((prev) => !prev);
            setOpenWorkerList(false);
          }}
          className="w-full py-3 rounded-xl bg-background text-heading font-bold border border-zinc-700 text-sm flex items-center justify-between px-3"
        >
          {selectedBranch ? selectedBranch.name : "Select branch"}
          <span className="text-xs text-gray-500">▼</span>
        </button>

        {openBranchList && (
          <div className="absolute left-0 right-0 mt-2 bg-white p-3 rounded-xl shadow border border-zinc-700 z-50 w-full grid gap-2">
            {branches.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  setOpenBranchList(false);
                  onBranchChange(b);
                }}
                className={`py-2 rounded-lg text-xs font-semibold text-left px-2 ${
                  selectedBranch?.id === b.id
                    ? "bg-pink-600 text-white"
                    : "bg-bgback text-[#6f5450] hover:bg-[#d4c5c5]"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Worker */}
      <div className="mb-4 relative" ref={workerRef}>
        <label className="block font-semibold font-desc ms-2 mb-2">Worker</label>
        <button
          onClick={() => {
            if (!selectedBranch) return;
            setOpenWorkerList((prev) => !prev);
            setOpenBranchList(false);
          }}
          className={`w-full py-3 rounded-xl bg-background text-heading font-bold border border-zinc-700 text-sm flex items-center justify-between px-3 ${
            !selectedBranch ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {selectedWorker
            ? `${selectedWorker.name} – ${selectedWorker.job}`
            : selectedBranch
            ? "Select worker"
            : "Select branch first"}
          <span className="text-xs text-gray-500">▼</span>
        </button>

        {selectedBranch && openWorkerList && (
          <div className="absolute left-0 right-0 mt-2 bg-white p-3 rounded-xl shadow border border-zinc-700 z-50 w-full grid gap-2 max-h-60 overflow-y-auto">
            {branchWorkers.map((w) => (
              <button
                key={w.id}
                onClick={() => {
                  setOpenWorkerList(false);
                  onWorkerChange({
                    ...w,
                    branchId: selectedBranch.id,
                    branchName: selectedBranch.name,
                  });
                }}
                className={`py-2 rounded-lg text-left px-2 text-xs font-semibold ${
                  selectedWorker?.id === w.id
                    ? "bg-pink-600 text-white"
                    : "bg-bgback text-[#6f5450] hover:bg-[#d4c5c5]"
                }`}
              >
                <div>{w.name}</div>
                <div className="text-[10px] text-gray-500">{w.job}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected worker summary */}
      {selectedWorker ? (
        <div className="mt-2 bg-slate-50 border p-3 rounded-xl shadow-sm flex items-center gap-3">
          <img
            src="/user.png"
            alt={selectedWorker.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <div className="font-semibold font-desc text-[#895e58] text-sm">
              {selectedWorker.name}
            </div>
            <div className="text-gray-400 font-desc text-xs">
              {selectedWorker.job}
            </div>
            <div className="text-[11px] text-gray-500 mt-0.5">
              {selectedWorker.branchName}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-gray-500 font-desc">
          Pehle branch select karo, phir worker choose karo.
        </p>
      )}
    </div>
  );
}