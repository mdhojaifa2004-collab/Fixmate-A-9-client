
const payments = [
  {
    id: "PAY-1001",
    service: "AC Servicing",
    technician: "Rahim Ahmed",
    amount: "৳2,000",
    transaction: "TXN-FM-001",
    date: "November 22, 2026",
    status: "Paid",
  },
  {
    id: "PAY-1002",
    service: "Laptop Repair",
    technician: "Karim Hasan",
    amount: "৳1,500",
    transaction: "TXN-FM-002",
    date: "November 19, 2026",
    status: "Paid",
  },
];

export default function CustomerPaymentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-indigo-400">
          Customer Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">
          Payment History
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          View your previous repair service payments.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-[#0F1728] text-xs uppercase text-slate-400">
              <tr>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Technician</th>
                <th className="px-5 py-4">Transaction ID</th>
                <th className="px-5 py-4">Payment Date</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {payments.map((payment) => (
                <tr
                  key={payment.id}
                  className="border-t border-[#293449] text-sm"
                >
                  <td className="px-5 py-4 text-white">
                    {payment.service}
                  </td>
                  <td className="px-5 py-4 text-slate-400">
                    {payment.technician}
                  </td>
                  <td className="px-5 py-4 text-indigo-400">
                    {payment.transaction}
                  </td>
                  <td className="px-5 py-4 text-slate-400">
                    {payment.date}
                  </td>
                  <td className="px-5 py-4 font-medium text-white">
                    {payment.amount}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
