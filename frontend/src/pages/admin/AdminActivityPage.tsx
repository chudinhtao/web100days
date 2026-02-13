import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { MdSportsBaseball, MdSportsSoccer,  } from "react-icons/md";

import AdminActivityPost from "./AdminActivityPost";
import AdminActivityEdit from "./AdminActivityEdit";
import { deleteActivity, getAllActivities } from "../../api/user.api";
import type { PlayItem, ActivityType } from "../guest/types/PlayItem";

const ITEMS_PER_PAGE = 6;

export default function AdminActivityPage() {
  const [activities, setActivities] = useState<PlayItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [view, setView] = useState<"list" | "create" | "edit">("list");
  const [editId, setEditId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ActivityType | "all">("all");
  const [page, setPage] = useState(1);

  // ================= FETCH =================
  const fetchActivities = async () => {
    try {
      setLoading(true);
      const data = await getAllActivities();
      setActivities(data);
    } catch {
      toast.error("Không thể tải dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (view === "list") fetchActivities();
  }, [view]);

  // ================= DELETE =================
  const handleDelete = async (id: string) => {
    if (!confirm("Bạn chắc chắn muốn xóa?")) return;
    try {
      await deleteActivity(id);
      toast.success("Đã xóa thành công");
      fetchActivities();
    } catch {
      toast.error("Xóa thất bại");
    }
  };

  // ================= FILTER + SEARCH =================
  const filteredData = useMemo(() => {
    return activities
      .filter((item) =>
        filter === "all" ? true : item.type === filter
      )
      .filter((item) =>
        item.title?.toLowerCase().includes(search.toLowerCase())
      );
  }, [activities, search, filter]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const paginatedData = filteredData.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setPage(1);
  }, [search, filter]);

  // ================= CREATE =================
  if (view === "create") {
    return (
      <div className="max-w-6xl mx-auto py-10">
        <AdminActivityPost
          onSuccess={() => {
            setView("list");
            fetchActivities();
          }}
          onCancel={() => setView("list")}
        />
      </div>
    );
  }

  // ================= EDIT =================
  if (view === "edit" && editId) {
    return (
      <div className="max-w-6xl mx-auto py-10">
        <AdminActivityEdit
          activityId={editId}
          onCancel={() => {
            setView("list");
            setEditId(null);
          }}
          onSuccess={() => {
            toast.success("Cập nhật thành công");
            setView("list");
            setEditId(null);
            fetchActivities();
          }}
        />
      </div>
    );
  }

  // ================= LIST VIEW =================
return (
  <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

    {/* HEADER */}
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 mb-8">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Activity Management
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Manage football & billiards activities
        </p>
      </div>

      <button
        onClick={() => setView("create")}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-semibold text-black transition"
      >
        <FiPlus size={18} />
        Add
      </button>
    </div>

    {/* SEARCH + FILTER */}
    <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between mb-6">

      {/* Search */}
      <div className="relative w-full sm:w-80">
        <FiSearch className="absolute left-3 top-3 text-gray-500" />
        <input
          type="text"
          placeholder="Search title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#1a1a1a] pl-10 pr-4 py-2 rounded-lg text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">

        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-lg border transition text-sm ${
            filter === "all"
              ? "bg-white text-black border-white"
              : "border-gray-700 text-gray-400 hover:bg-[#1a1a1a]"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("football")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition text-sm ${
            filter === "football"
              ? "bg-green-500 text-black border-green-500"
              : "border-gray-700 text-gray-400 hover:bg-[#1a1a1a]"
          }`}
        >
          <MdSportsSoccer size={16} />
          Football
        </button>

        <button
          onClick={() => setFilter("billiards")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition text-sm ${
            filter === "billiards"
              ? "bg-blue-500 text-black border-blue-500"
              : "border-gray-700 text-gray-400 hover:bg-[#1a1a1a]"
          }`}
        >
          <MdSportsBaseball size={16} />
          Billiards
        </button>

      </div>
    </div>

    {/* TABLE WRAPPER (SCROLL MOBILE) */}
    <div className="bg-[#121212] rounded-xl border border-gray-800 shadow-lg">

      <div className="overflow-x-auto">
        <table className="min-w-[900px] w-full text-sm">

          <thead className="bg-[#1c1c1c] text-gray-400">
            <tr>
              <th className="px-4 py-4 text-left">#</th>
              <th className="px-4 py-4 text-left">Title</th>
              <th className="px-4 py-4 text-left">Location</th>
              <th className="px-4 py-4 text-left">Score</th>
              <th className="px-4 py-4 text-left">Result</th>
              <th className="px-4 py-4 text-left">Image</th>
              <th className="px-4 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="py-10 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-10 text-center text-gray-500">
                  No activities found
                </td>
              </tr>
            ) : (
              paginatedData.map((post, index) => {
                const score =
                  post.type === "football"
                    ? `${post.footballDetails?.scoreA ?? 0} - ${post.footballDetails?.scoreB ?? 0}`
                    : `${post.billiardsDetails?.racksWon ?? 0} - ${post.billiardsDetails?.racksLost ?? 0}`;

                return (
                  <tr
                    key={post._id}
                    className="border-b border-gray-800 hover:bg-[#1a1a1a] transition"
                  >
                    <td className="px-4 py-4 text-gray-500">
                      {(page - 1) * ITEMS_PER_PAGE + index + 1}
                    </td>

                    <td className="px-4 py-4 font-medium text-white whitespace-nowrap">
                      {post.title}
                    </td>

                    <td className="px-4 py-4 text-gray-400 whitespace-nowrap">
                      {post.location ?? "-"}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      {score}
                    </td>

                    <td className="px-4 py-4 capitalize whitespace-nowrap">
                      {post.footballDetails?.result ?? "-"}
                    </td>

                    <td className="px-4 py-4">
                      {post.images?.[0] ? (
                        <img
                          src={post.images[0]}
                          alt="thumbnail"
                          className="w-16 h-12 object-cover rounded-lg border border-gray-700"
                        />
                      ) : (
                        <div className="w-16 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500 text-xs">
                          No Image
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-4">
                        <button
                          onClick={() => {
                            setEditId(post._id || "");
                            setView("edit");
                          }}
                          className="text-gray-400 hover:text-green-400 transition"
                        >
                          <FiEdit size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(post._id || "")}
                          className="text-gray-400 hover:text-red-500 transition"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 py-4 border-t border-gray-800">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="disabled:opacity-30 text-gray-400 hover:text-white"
        >
          <FiChevronLeft size={20} />
        </button>

        <span className="text-gray-400 text-sm">
          Page {page} / {totalPages || 1}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="disabled:opacity-30 text-gray-400 hover:text-white"
        >
          <FiChevronRight size={20} />
        </button>
      </div>

    </div>
  </div>
);

}
