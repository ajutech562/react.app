export default function EmailAccounts() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Email Accounts</h1>

      <div className="bg-white border rounded-xl divide-y">
        {["test@company.com", "info@company.com", "support@company.com"].map((email) => (
          <div key={email} className="p-5 flex justify-between items-center">
            <div>
              <p className="font-medium text-black" >{email}</p>
              <p className="text-xs text-black">SMTP / IMAP configured</p>
            </div>

            <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700">
              Verified
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
