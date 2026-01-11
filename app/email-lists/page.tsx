"use client"

import { motion } from "framer-motion"
import { Users, MailPlus } from "lucide-react"
import PageWrapper from "../../components/page-transition"

const lists = [
  {
    name: "Customers",
    contacts: 32,
    openRate: "48%",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    name: "Leads",
    contacts: 18,
    openRate: "22%",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    name: "Subscribers",
    contacts: 24,
    openRate: "35%",
    gradient: "from-purple-500 to-pink-600",
  },
]

export default function EmailLists() {
  return (
    <PageWrapper>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Email Lists
        </h1>

        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm hover:opacity-90">
          <MailPlus className="h-4 w-4" />
          New List
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {lists.map((list, index) => (
          <motion.div
            key={list.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-lg transition"
          >
            {/* Badge */}
            <span
              className={`inline-block text-xs px-3 py-1 rounded-full bg-gradient-to-r ${list.gradient} text-white`}
            >
              Active
            </span>

            {/* Title */}
            <h2 className="mt-3 text-lg font-semibold text-gray-800">
              {list.name}
            </h2>
            <p className="text-xs text-gray-500">
              Manage and target your contacts
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-5">
              <div className="bg-gray-50 rounded-lg p-3 text-center">
                <Users className="mx-auto h-4 w-4 text-gray-400 mb-1" />
                <p className="text-xs text-gray-500">Contacts</p>
                <p className="font-semibold text-gray-800">
                  {list.contacts}
                </p>
              </div>

              <div
                className={`rounded-lg p-3 text-center text-white bg-gradient-to-br ${list.gradient}`}
              >
                <p className="text-xs opacity-90">Open Rate</p>
                <p className="font-semibold">{list.openRate}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  )
}
