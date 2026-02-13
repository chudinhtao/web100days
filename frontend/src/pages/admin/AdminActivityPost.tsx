import { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import {
  FiImage,
  FiCalendar,
  FiMapPin,
  FiTag,
  FiX,
  FiSave
} from 'react-icons/fi';
import { createActivity } from '../../api/user.api';

interface PostProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const AdminActivityPost = ({ onSuccess, onCancel }: PostProps) => {
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'football',
    location: '',
    activityDate: new Date().toISOString().slice(0, 16),
    tags: '',
    footballDetails: {
      teamAName: '',
      teamBName: '',
      scoreA: 0,
      scoreB: 0,
      matchType: '',
      goals: 0,
      result: 'win'
    },
    billiardsDetails: {
      mode: '',
      racksWon: 0,
      racksLost: 0,
      note: ''
    }
  });

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDetailChange = (
    type: 'footballDetails' | 'billiardsDetails',
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [name]: e.target.type === 'number' ? Number(value) : value
      }
    }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const filesArray = Array.from(e.target.files);

    setSelectedFiles(prev => [...prev, ...filesArray]);

    const newPreviewUrls = filesArray.map(file =>
      URL.createObjectURL(file)
    );

    setPreviewUrls(prev => [...prev, ...newPreviewUrls]);
  };

  const handleRemoveImage = (index: number) => {
    URL.revokeObjectURL(previewUrls[index]);
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.content) {
      toast.error('Please enter Title and Content!');
      return;
    }

    try {
      setLoading(true);
      const dataToSubmit = new FormData();

      dataToSubmit.append('title', formData.title);
      dataToSubmit.append('content', formData.content);
      dataToSubmit.append('type', formData.type);
      dataToSubmit.append('location', formData.location);
      dataToSubmit.append('activityDate', formData.activityDate);
      dataToSubmit.append('authorId', '65b9c1d2e3f4a5b6c7d8e9f0');

      if (formData.tags) {
        const tagsArray = formData.tags
          .split(',')
          .map(tag => tag.trim())
          .filter(Boolean);

        tagsArray.forEach(tag =>
          dataToSubmit.append('tags[]', tag)
        );
      }

      if (formData.type === 'football') {
        dataToSubmit.append(
          'footballDetails',
          JSON.stringify(formData.footballDetails)
        );
      } else {
        dataToSubmit.append(
          'billiardsDetails',
          JSON.stringify(formData.billiardsDetails)
        );
      }

      selectedFiles.forEach(file => {
        dataToSubmit.append('images', file);
      });

      await createActivity(dataToSubmit);

      toast.success('Post created successfully!');
      onSuccess?.();

    } catch (error) {
      console.error(error);
      toast.error('Error creating post');
    } finally {
      setLoading(false);
    }
  };

return (
  <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

    <div className="bg-[#111] rounded-2xl border border-gray-800 shadow-xl p-6 sm:p-8">

      {/* HEADER */}
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <span className="bg-green-500/20 p-2 rounded-lg">
          <FiSave className="text-green-400 text-xl" />
        </span>
        Create New Activity
      </h2>

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* TYPE + DATE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">
              Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-green-500 transition"
            >
              <option value="football">Football</option>
              <option value="billiards">Billiards</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
              <FiCalendar className="text-green-400" />
              Date & Time
            </label>
            <input
              type="datetime-local"
              name="activityDate"
              value={formData.activityDate}
              onChange={handleChange}
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-green-500 transition"
            />
          </div>
        </div>

        {/* TITLE + LOCATION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">
              Title *
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-[#1a1a1a] border border-green-500 rounded-xl p-3 text-white focus:ring-2 focus:ring-green-500 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
              <FiMapPin className="text-green-400" />
              Location
            </label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-green-500 transition"
            />
          </div>
        </div>

        {/* FOOTBALL DETAILS */}
        {formData.type === "football" && (
          <div className="bg-[#141414] p-6 rounded-2xl border border-gray-800">
            <h3 className="text-white font-semibold mb-6 text-lg">
              Football Details
            </h3>

            {/* SCORE RESPONSIVE */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">

              {/* TEAM A */}
              <div className="flex flex-col items-center gap-3 w-full sm:w-auto">
                <input
                  name="teamAName"
                  placeholder="Team A"
                  value={formData.footballDetails.teamAName}
                  onChange={(e) => handleDetailChange("footballDetails", e)}
                  className="w-full sm:w-40 bg-transparent border-b border-gray-600 text-white text-center outline-none"
                />
                <input
                  type="number"
                  name="scoreA"
                  value={formData.footballDetails.scoreA}
                  onChange={(e) => handleDetailChange("footballDetails", e)}
                  className="w-20 text-3xl font-bold text-center bg-[#222] rounded-xl p-2"
                />
              </div>

              <span className="text-4xl font-bold text-green-400">:</span>

              {/* TEAM B */}
              <div className="flex flex-col items-center gap-3 w-full sm:w-auto">
                <input
                  name="teamBName"
                  placeholder="Team B"
                  value={formData.footballDetails.teamBName}
                  onChange={(e) => handleDetailChange("footballDetails", e)}
                  className="w-full sm:w-40 bg-transparent border-b border-gray-600 text-white text-center outline-none"
                />
                <input
                  type="number"
                  name="scoreB"
                  value={formData.footballDetails.scoreB}
                  onChange={(e) => handleDetailChange("footballDetails", e)}
                  className="w-20 text-3xl font-bold text-center bg-[#222] rounded-xl p-2"
                />
              </div>
            </div>

            {/* RESULT */}
            <div className="mt-6">
              <label className="text-sm text-gray-400 mb-2 block">
                Match Result
              </label>
              <select
                name="result"
                value={formData.footballDetails.result}
                onChange={(e) => handleDetailChange("footballDetails", e)}
                className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-green-500 transition"
              >
                <option value="win">Win</option>
                <option value="draw">Draw</option>
                <option value="loss">Loss</option>
              </select>
            </div>
          </div>
        )}
{/* BILLIARDS DETAILS */}
{formData.type === "billiards" && (
  <div className="bg-[#141414] p-6 rounded-2xl border border-gray-800">
    <h3 className="text-white font-semibold mb-6 text-lg">
      Billiards Details
    </h3>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* MODE */}
      <div>
        <label className="text-sm text-gray-400 mb-2 block">
          Game Mode
        </label>
        <input
          name="mode"
          placeholder="8-ball, 9-ball, Carom..."
          value={formData.billiardsDetails.mode}
          onChange={(e) => handleDetailChange("billiardsDetails", e)}
          className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-green-500 transition"
        />
      </div>

      {/* SCORE SECTION */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-400 mb-2 block">
            Racks Won
          </label>
          <input
            type="number"
            name="racksWon"
            value={formData.billiardsDetails.racksWon}
            onChange={(e) => handleDetailChange("billiardsDetails", e)}
            className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white text-center text-xl font-semibold focus:border-green-500 transition"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400 mb-2 block">
            Racks Lost
          </label>
          <input
            type="number"
            name="racksLost"
            value={formData.billiardsDetails.racksLost}
            onChange={(e) => handleDetailChange("billiardsDetails", e)}
            className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white text-center text-xl font-semibold focus:border-green-500 transition"
          />
        </div>
      </div>
    </div>

    {/* NOTE */}
    <div className="mt-6">
      <label className="text-sm text-gray-400 mb-2 block">
        Note
      </label>
      <textarea
        name="note"
        value={formData.billiardsDetails.note}
        onChange={(e) => handleDetailChange("billiardsDetails", e)}
        rows={3}
        className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white resize-none focus:border-green-500 transition"
      />
    </div>
  </div>
)}

        {/* CONTENT */}
        <div>
          <label className="text-sm text-gray-400 mb-2 block">
            Content *
          </label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows={5}
            className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-4 text-white focus:border-green-500 resize-none transition"
          />
        </div>

        {/* TAGS */}
        <div>
          <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
            <FiTag className="text-green-400" />
            Tags
          </label>
          <input
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-green-500 transition"
          />
        </div>

        {/* UPLOAD */}
        <div>
          <input
            type="file"
            multiple
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileSelect}
            className="hidden"
          />

          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-700 rounded-2xl p-8 sm:p-10 flex flex-col items-center cursor-pointer hover:border-green-500 hover:bg-[#1a1a1a] transition"
          >
            <div className="bg-green-500/10 p-4 rounded-full mb-4">
              <FiImage className="text-3xl text-green-400" />
            </div>
            <span className="text-white font-semibold text-center">
              Upload Activity Images
            </span>
            <span className="text-gray-500 text-sm mt-2 text-center">
              JPG, PNG — Multiple supported
            </span>
          </div>

          {previewUrls.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
              {previewUrls.map((url, index) => (
                <div
                  key={index}
                  className="relative group rounded-xl overflow-hidden border border-gray-700"
                >
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-2 right-2 bg-black/70 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-red-500"
                  >
                    <FiX size={14} />
                  </button>
                  <img
                    src={url}
                    alt=""
                    className="w-full h-28 sm:h-32 object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6 border-t border-gray-800">
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:w-auto px-6 py-3 rounded-xl text-gray-400 hover:text-white transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className={`w-full sm:w-auto px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition ${
              loading
                ? "bg-green-700"
                : "bg-gradient-to-r from-green-500 to-emerald-400 hover:scale-105"
            }`}
          >
            <FiSave />
            {loading ? "Saving..." : "Save Activity"}
          </button>
        </div>

      </form>
    </div>
  </div>
);

};

export default AdminActivityPost;
