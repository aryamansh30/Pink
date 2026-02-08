import React from "react";

export const SupportView = () => {
  return (
    <div className="space-y-6 pb-32 pt-6 px-4">
      <h1 className="text-2xl font-bold text-[#333333]">Support</h1>
      <p className="text-gray-600">
        If food feels hard right now, you’re not alone. Here are a few gentle options you can use without sharing your identity.
      </p>

      <div className="space-y-3">
        <div className="bg-white rounded-3xl border border-[#EAE7E2] p-5">
          <div className="font-bold text-[#333333]">Anonymous chat</div>
          <p className="text-sm text-gray-600 mt-1">
            Add your in-app assistant or a simple “talk it out” flow here.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EAE7E2] p-5">
          <div className="font-bold text-[#333333]">A 60-second reset</div>
          <p className="text-sm text-gray-600 mt-1">
            Try: breathe in 4, hold 2, out 6 — repeat 5 times.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EAE7E2] p-5">
          <div className="font-bold text-[#333333]">If you need urgent help</div>
          <p className="text-sm text-gray-600 mt-1">
            If you feel in immediate danger, contact local emergency services. (You can tailor resources by country later.)
          </p>
        </div>
      </div>
    </div>
  );
};
