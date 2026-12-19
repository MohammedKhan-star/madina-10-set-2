
"use client";

import { useEffect, useState } from "react";

export default function ResultTable({ student }) {
  const [rows, setRows] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const [percentage, setPercentage] = useState("0.00");
  const [grade, setGrade] = useState("");
  const [overallResult, setOverallResult] = useState("PASS");

  useEffect(() => {
    if (!student?.subjects) return;

    const s = student.subjects;

    const data = [
      { name: "First Language", exam: Number(s.languages[0].exam || 0), pass: 28 },
      { name: "Second Language", exam: Number(s.languages[1].exam || 0), pass: 20 },
      { name: "English", exam: Number(s.languages[2].exam || 0), pass: 28 },
      { name: "Mathematics", exam: Number(s.mathematics.exam || 0), pass: 28 },
      {
        name: "Science",
        exam:
          Number(s.science.physical.exam || 0) +
          Number(s.science.biological.exam || 0),
        pass: 28,
      },
      { name: "Social Studies", exam: Number(s.social.exam || 0), pass: 28 },
    ].map((sub) => ({
      ...sub,
      result: sub.exam >= sub.pass ? "PASS" : "FAIL",
    }));

    const total = data.reduce((sum, sub) => sum + sub.exam, 0);
    const percent = (total / 480) * 100;

    let gradeValue = "E";
    if (percent >= 91) gradeValue = "A1";
    else if (percent >= 81) gradeValue = "A2";
    else if (percent >= 71) gradeValue = "B1";
    else if (percent >= 61) gradeValue = "B2";
    else if (percent >= 51) gradeValue = "C1";
    else if (percent >= 41) gradeValue = "C2";
    else if (percent >= 35) gradeValue = "D";

    setRows(data);
    setGrandTotal(total);
    setPercentage(percent.toFixed(2));
    setGrade(gradeValue);
    setOverallResult(
      data.every((sub) => sub.result === "PASS") ? "PASS" : "FAIL"
    );
  }, [student]);

  return (
    <div className="bg-slate-100 px-3 py-5 print:bg-white print:p-0">

      <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg print:rounded-none print:shadow-none">

        {/* Compact Header */}
        <div className="border-b-4 border-[#d6b56d] bg-[#10264b] px-4 py-5 text-center text-white print:bg-[#10264b]">
          <p className="text-[10px] font-bold uppercase tracking-[3px] text-amber-300">
            Academic Assessment
          </p>

          <h2 className="mt-1 text-xl font-extrabold">
            SSC PUBLIC EXAMINATION
          </h2>

          <p className="mt-1 text-xs tracking-widest text-blue-100">
            STUDENT MARKS MEMO · 2026
          </p>
        </div>

        <div className="p-4 sm:p-6">

          {/* Student Information */}
          <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#10264b]">
              Student Information
            </h3>
            <span className="rounded bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-900">
              SET - 2
            </span>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3">

            <div>
              <p className="text-[10px] uppercase text-slate-500">Student Name</p>
              <p className="text-sm font-bold text-slate-800">
                {student.studentName}
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase text-slate-500">Hall Ticket</p>
              <p className="text-sm font-bold text-slate-800">
                {student.hallTicket}
              </p>
            </div>

            <div className="col-span-2">
              <p className="text-[10px] uppercase text-slate-500">School</p>
              <p className="text-sm font-bold text-slate-800">
                {student.schoolName}
              </p>
            </div>

          </div>

          {/* Marks Table */}
          <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-[#10264b]">
            Subject-wise Marks
          </h3>

          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#10264b] text-white">
                <th className="border border-[#10264b] px-3 py-2 text-left">
                  Subject
                </th>
                <th className="border border-[#10264b] px-2 py-2 text-center">
                  Max
                </th>
                <th className="border border-[#10264b] px-2 py-2 text-center">
                  Marks
                </th>
                <th className="border border-[#10264b] px-2 py-2 text-center">
                  Result
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((sub, i) => (
                <tr key={i} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-800">
                    {sub.name}
                  </td>
                  <td className="border border-slate-200 px-2 py-2 text-center">
                    80
                  </td>
                  <td className="border border-slate-200 px-2 py-2 text-center font-bold text-[#10264b]">
                    {sub.exam}
                  </td>
                  <td className="border border-slate-200 px-2 py-2 text-center">
                    <span
                      className={`font-bold ${
                        sub.result === "PASS"
                          ? "text-emerald-700"
                          : "text-red-600"
                      }`}
                    >
                      {sub.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Summary */}
          <h3 className="mb-2 mt-5 text-sm font-bold uppercase tracking-wide text-[#10264b]">
            Overall Performance
          </h3>

          <div className="grid grid-cols-3 gap-2">

            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3">
              <p className="text-[9px] font-bold text-slate-500">TOTAL</p>
              <p className="mt-1 text-lg font-extrabold text-[#10264b]">
                {grandTotal}/480
              </p>
            </div>

            <div className="rounded-lg border border-amber-100 bg-amber-50 p-3">
              <p className="text-[9px] font-bold text-slate-500">PERCENTAGE</p>
              <p className="mt-1 text-lg font-extrabold text-amber-700">
                {percentage}%
              </p>
            </div>

            <div className="rounded-lg border border-purple-100 bg-purple-50 p-3">
              <p className="text-[9px] font-bold text-slate-500">GRADE</p>
              <p className="mt-1 text-lg font-extrabold text-purple-700">
                {grade}
              </p>
            </div>

          </div>

          {/* Final Result */}
          <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-xs font-bold uppercase tracking-wide text-[#10264b]">
              Final Examination Result
            </p>

            <span
              className={`text-lg font-black tracking-wider ${
                overallResult === "PASS"
                  ? "text-emerald-700"
                  : "text-red-600"
              }`}
            >
              {overallResult}
            </span>
          </div>

          {/* Passing Criteria */}
          <div className="mt-3 text-[10px] leading-5 text-slate-500">
            <p>
              <strong>Passing Criteria:</strong> All subjects 28/80 |
              Second Language 20/80 | Maximum 480 marks.
            </p>
          </div>

          {/* Print Button */}
          <div className="mt-5 text-center print:hidden">
            <button
              onClick={() => window.print()}
              className="rounded-lg bg-[#10264b] px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-blue-900"
            >
              Print Marks Memo
            </button>
          </div>

        </div>

        {/* Minimal Footer */}
        <div className="border-t-2 border-[#d6b56d] bg-[#10264b] px-4 py-2 text-center text-[10px] text-blue-100 print:bg-[#10264b]">
          Examination Department · 2026
        </div>

      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 8mm;
          }

          body {
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          table,
          tr,
          .rounded-lg {
            break-inside: avoid;
          }
        }
      `}</style>

    </div>
  );
}
