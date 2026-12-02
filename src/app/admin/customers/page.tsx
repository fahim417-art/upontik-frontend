"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { Search, Mail, MessageSquare, Trash2, Loader2 } from "lucide-react";

export default function AdminCustomersPage() {
  const { showToast } = useStore();
  const [customers, setCustomers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);

  const getAuthHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("upontik_token") : null;
    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;
    return headers;
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/customers", {
        headers: getAuthHeaders(),
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        setCustomers(data.data || []);
      }
    } catch {
      showToast("Failed to fetch customer directory", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const filtered = customers.filter(
    (c) =>
      c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.phone && c.phone.includes(searchQuery))
  );

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((c) => selectedIds.includes(String(c._id)));

  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((c) => String(c._id)));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDeleteSingle = async (custId: string, name: string) => {
    if (
      !confirm(
        `আপনি কি নিশ্চিতভাবে "${name}"-কে ডিলিট করতে চান? এতে এই কাস্টমারের সব অর্ডার, রেভিনিউ এবং চ্যাট ডাটাবেজ থেকে স্থায়ীভাবে মুছে যাবে।`
      )
    ) {
      return;
    }

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/customers/${encodeURIComponent(custId)}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message || "Customer and associated revenue deleted.", "success");
        setCustomers((prev) => prev.filter((c) => String(c._id) !== custId));
        setSelectedIds((prev) => prev.filter((x) => x !== custId));
      } else {
        showToast(data.error || "Failed to delete customer", "error");
      }
    } catch {
      showToast("Delete failed", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (
      !confirm(
        `আপনি কি নিশ্চিতভাবে নির্বাচিত ${selectedIds.length} জন কাস্টমারকে ডিলিট করতে চান? এতে তাদের সব অর্ডার, রেভিনিউ এবং চ্যাট ডাটাবেজ থেকে স্থায়ীভাবে মুছে যাবে।`
      )
    ) {
      return;
    }

    setIsDeleting(true);
    try {
      const res = await fetch("/api/admin/customers/bulk-delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        credentials: "include",
        body: JSON.stringify({ ids: selectedIds }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message || "Selected customers & revenue deleted.", "success");
        setCustomers((prev) => prev.filter((c) => !selectedIds.includes(String(c._id))));
        setSelectedIds([]);
      } else {
        showToast(data.error || "Bulk delete failed", "error");
      }
    } catch {
      showToast("Bulk delete failed", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E8DFC8]/70 dark:border-[#2C2620] gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#211D1A] dark:text-[#FAF6F0] font-normal">
            Customer Directory & Patron Inboxes
          </h1>
          <p className="text-xs text-[#80644B] dark:text-[#A39789] mt-1">
            Registered patrons with official Customer IDs. Select customers to remove them and their associated revenue permanently.
          </p>
        </div>

        {selectedIds.length > 0 && (
          <button
            type="button"
            onClick={handleBulkDelete}
            disabled={isDeleting}
            className="py-2.5 px-5 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-editorial font-bold rounded flex items-center gap-2 shadow-sm transition-colors disabled:opacity-50"
          >
            {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
            <span>Delete Selected ({selectedIds.length})</span>
          </button>
        )}
      </div>

      <div className="bg-white/65 dark:bg-[#171411]/75 backdrop-blur-md border border-[#E8DFC8] dark:border-[#2C2620] rounded-lg shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#E8DFC8]/60 dark:border-[#2C2620] flex items-center gap-3">
          <Search className="w-4 h-4 text-[#80644B] dark:text-[#A39789]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patron by name, email or phone..."
            className="w-full bg-transparent text-xs text-[#211D1A] dark:text-[#FAF6F0] focus:outline-none placeholder-[#80644B]/60 dark:placeholder-[#A39789]/60"
          />
        </div>

        {isLoading ? (
          <div className="py-16 text-center text-xs text-[#80644B] dark:text-[#D49542] font-serif">
            Loading patron records...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-xs text-[#80644B] dark:text-[#A39789]">
            No customers registered yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#FAF7F2] dark:bg-[#1E1A16] border-b border-[#E8DFC8] dark:border-[#2C2620] text-[#80644B] dark:text-[#D49542] uppercase tracking-editorial text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 w-10">
                    <input
                      type="checkbox"
                      checked={allFilteredSelected}
                      onChange={toggleSelectAll}
                      title="Select All"
                      className="accent-[#D49542] rounded cursor-pointer"
                    />
                  </th>
                  <th className="py-3.5 px-4">Customer ID</th>
                  <th className="py-3.5 px-4">Patron Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Phone</th>
                  <th className="py-3.5 px-4">Member Since</th>
                  <th className="py-3.5 px-4">Role / Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DFC8]/40 dark:divide-[#2C2620]">
                {filtered.map((c) => {
                  const custId = String(c._id);
                  const isChecked = selectedIds.includes(custId);
                  const chatParams = new URLSearchParams({
                    sessionId: `cust_${custId}`,
                    customerId: custId,
                    name: c.name || "Patron",
                    email: c.email || "",
                    phone: c.phone || "",
                  }).toString();

                  return (
                    <tr
                      key={custId || c.email}
                      className={`transition-colors ${
                        isChecked
                          ? "bg-[#D49542]/10"
                          : "hover:bg-[#EAE0D0]/20 dark:hover:bg-[#1E1A16]/50"
                      }`}
                    >
                      <td className="py-3.5 px-4">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectOne(custId)}
                          className="accent-[#D49542] rounded cursor-pointer"
                        />
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-xs text-[#D49542]">
                        #UPK-CUST-{custId.slice(-6).toUpperCase()}
                      </td>
                      <td className="py-3.5 px-4 font-serif font-medium text-[#211D1A] dark:text-[#F5EFE8]">
                        {c.name}
                      </td>
                      <td className="py-3.5 px-4 text-[#80644B] dark:text-[#A39789]">
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#D49542] shrink-0" />
                          <span>{c.email}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[#80644B] dark:text-[#A39789]">
                        {c.phone || "—"}
                      </td>
                      <td className="py-3.5 px-4 text-[#80644B] dark:text-[#A39789] font-mono text-[11px]">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                          {c.role || "customer"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/admin/support?${chatParams}`}
                            className="inline-flex items-center gap-1.5 py-1 px-3 bg-[#FAF7F2] dark:bg-[#1E1A16] border border-[#E8DFC8] dark:border-[#2C2620] hover:border-[#D49542] text-[#211D1A] dark:text-[#FAF6F0] rounded-full text-xs font-medium transition-colors"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-[#D49542]" />
                            <span>Message</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeleteSingle(custId, c.name || c.email)}
                            disabled={isDeleting}
                            title="Delete Customer & Revenue"
                            className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
