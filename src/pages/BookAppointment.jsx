import React, { useState } from "react";
import DateTimePicker from "../components/DateTimePicker";
import ServiceSelector from "../components/ServiceSelector";
import CartSummary from "../components/CartSummary";
import { useSelector } from "react-redux";
import WorkerUI from "../components/WorkerUI";
import Hero from "../components/Hero";

export default function BookAppointment() {
  const bookings = useSelector((s) => s.booking.bookings);

  const [selectedStart, setSelectedStart] = useState({ date: "", time: "" });
  const [selectedBranch, setSelectedBranch] = useState(null); // {id,name}
  const [selectedWorker, setSelectedWorker] = useState(null); // {id,name,job,branchId}

  return (
    <div>
      <Hero title="BOOK  APPOINTMENT" bgImage="/assist/banner.jpg" />
      <div className="p-6 max-w-5xl pt-6 mb-5 mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
        <WorkerUI
            selectedBranch={selectedBranch}
            onBranchChange={(b) => {
              setSelectedBranch(b);
              setSelectedWorker(null); // branch change par worker reset
              setSelectedStart({ date: "", time: "" });
            }}
            selectedWorker={selectedWorker}
            onWorkerChange={(w) => {
              setSelectedWorker(w);
              setSelectedStart({ date: "", time: "" });
            }}
          />
          <DateTimePicker
            bookings={bookings}
            onSelect={setSelectedStart}
            selectedWorker={selectedWorker}
            disabled={!selectedWorker} // jab tak worker select nahi, ye disable
          />
          <ServiceSelector />
        </div>
        <div className="space-y-4">

          <CartSummary
            selectedStart={selectedStart}
            selectedBranch={selectedBranch}
            selectedWorker={selectedWorker}
          />
        </div>
      </div>
    </div>
  );
}