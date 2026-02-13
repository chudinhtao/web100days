import { useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import {
  FiImage,
  FiCalendar,
  FiMapPin,
  FiTag,
  FiX,
  FiEdit
} from 'react-icons/fi';
import { getAllActivityById, updateActivity } from '../../api/user.api';
import type { PlayItem } from '../guest/types/PlayItem';

interface EditProps {
  activityId: string;
  onCancel?: () => void;
  onSuccess?: () => void;
}

const AdminActivityEdit = ({ activityId, onCancel, onSuccess }: EditProps) => {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<PlayItem & { tagsString?: string }>({
    _id: '',
    authorId: '',
    title: '',
    content: '',
    type: 'football',
    location: '',
    activityDate: '',
    images: [],
    tagsString: '',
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

  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  useEffect(() => {
    const fetchOldData = async () => {
      try {
        setFetching(true);
        const data: PlayItem = await getAllActivityById(activityId);

        const formattedDate = data.activityDate
          ? new Date(data.activityDate).toISOString().slice(0, 16)
          : '';

        const tagsString =
          data.tags && Array.isArray(data.tags)
            ? data.tags.join(', ')
            : '';

        setFormData(prev => ({
          ...prev,
          ...data,
          activityDate: formattedDate,
          tagsString,
          footballDetails: data.footballDetails || prev.footballDetails,
          billiardsDetails: data.billiardsDetails || prev.billiardsDetails
        }));

        setExistingImages(data.images || []);
      } catch (error) {
        toast.error('Lỗi tải dữ liệu!');
        onCancel?.();
      } finally {
        setFetching(false);
      }
    };

    if (activityId) fetchOldData();
  }, [activityId, onCancel]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDetailChange = (
    type: 'footballDetails' | 'billiardsDetails',
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement|HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [type]: {
        ...prev[type as keyof PlayItem] as any,
        [name]: e.target.type === 'number' ? Number(value) : value
      }
    }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const filesArray = Array.from(e.target.files);
    setSelectedFiles(prev => [...prev, ...filesArray]);

    const previews = filesArray.map(file =>
      URL.createObjectURL(file)
    );

    setPreviewUrls(prev => [...prev, ...previews]);
  };

  const handleRemoveExistingImage = (index: number) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleRemoveNewImage = (index: number) => {
    URL.revokeObjectURL(previewUrls[index]);
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.content)
      return toast.error('Vui lòng nhập đủ thông tin!');

    try {
      setLoading(true);
      const dataToSubmit = new FormData();

      dataToSubmit.append('title', formData.title);
      dataToSubmit.append('content', formData.content);
      dataToSubmit.append('type', formData.type||"");
      dataToSubmit.append('location', formData.location || '');
      dataToSubmit.append(
        'activityDate',
        formData.activityDate || new Date().toISOString()
      );

      if (formData.tagsString) {
        formData.tagsString
          .split(',')
          .map(tag => tag.trim())
          .filter(Boolean)
          .forEach(tag =>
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

      existingImages.forEach(url =>
        dataToSubmit.append('existingImages[]', url)
      );

      selectedFiles.forEach(file =>
        dataToSubmit.append('images', file)
      );

      await updateActivity(activityId, dataToSubmit);

      toast.success('Cập nhật thành công!');
      onSuccess?.();
    } catch {
      toast.error('Lỗi cập nhật!');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
return (
  <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

    <div className="bg-[#111] rounded-2xl border border-gray-800 shadow-xl p-6 sm:p-8">

      {/* HEADER */}
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <span className="bg-yellow-500/20 p-2 rounded-lg">
          <FiEdit className="text-yellow-400 text-xl" />
        </span>
        Edit Activity
        <span className="text-yellow-400 text-sm sm:text-lg">
          #{activityId.slice(-6)}
        </span>
      </h2>

      <form onSubmit={handleUpdateSubmit} className="space-y-8">

        {/* TYPE + DATE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">
              Type
            </label>
            <select
              disabled
              value={formData.type}
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-gray-500"
            >
              <option value="football">Football</option>
              <option value="billiards">Billiards</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
              <FiCalendar className="text-yellow-400" />
              Date & Time
            </label>
            <input
              type="datetime-local"
              name="activityDate"
              value={formData.activityDate}
              onChange={handleChange}
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-yellow-500 transition"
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
              className="w-full bg-[#1a1a1a] border border-yellow-500 rounded-xl p-3 text-white focus:ring-2 focus:ring-yellow-500 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
              <FiMapPin className="text-yellow-400" />
              Location
            </label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-yellow-500 transition"
            />
          </div>
        </div>

        {/* FOOTBALL DETAIL */}
        {formData.type === 'football' && (
          <div className="bg-[#141414] p-6 sm:p-8 rounded-2xl border border-gray-800 space-y-6">

            <div className="text-lg font-semibold text-yellow-400 text-center">
              Football Match Detail
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">

              {/* TEAM A */}
              <div className="flex flex-col items-center gap-3 w-full sm:w-auto">
                <input
                  name="teamAName"
                  value={formData.footballDetails?.teamAName || ''}
                  onChange={(e) => handleDetailChange('footballDetails', e)}
                  placeholder="Team A"
                  className="w-full sm:w-40 bg-transparent border-b border-gray-600 text-white text-center outline-none focus:border-yellow-500 pb-1"
                />
                <input
                  type="number"
                  name="scoreA"
                  value={formData.footballDetails?.scoreA || 0}
                  onChange={(e) => handleDetailChange('footballDetails', e)}
                  className="w-20 text-3xl font-bold text-center bg-[#1f1f1f] rounded-xl p-2 border border-gray-700 focus:border-yellow-500"
                />
              </div>

              <span className="text-4xl sm:text-5xl font-bold text-yellow-400">
                :
              </span>

              {/* TEAM B */}
              <div className="flex flex-col items-center gap-3 w-full sm:w-auto">
                <input
                  name="teamBName"
                  value={formData.footballDetails?.teamBName || ''}
                  onChange={(e) => handleDetailChange('footballDetails', e)}
                  placeholder="Team B"
                  className="w-full sm:w-40 bg-transparent border-b border-gray-600 text-white text-center outline-none focus:border-yellow-500 pb-1"
                />
                <input
                  type="number"
                  name="scoreB"
                  value={formData.footballDetails?.scoreB || 0}
                  onChange={(e) => handleDetailChange('footballDetails', e)}
                  className="w-20 text-3xl font-bold text-center bg-[#1f1f1f] rounded-xl p-2 border border-gray-700 focus:border-yellow-500"
                />
              </div>
            </div>
          </div>
        )}
{/* BILLIARDS DETAIL */}
{formData.type === 'billiards' && (
  <div className="bg-[#141414] p-6 sm:p-8 rounded-2xl border border-gray-800 space-y-6">

    <div className="text-lg font-semibold text-yellow-400 text-center">
      Billiards Match Detail
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

      {/* MODE */}
      <div>
        <label className="text-sm text-gray-400 mb-2 block">
          Game Mode
        </label>
        <input
          name="mode"
          value={formData.billiardsDetails?.mode || ''}
          onChange={(e) => handleDetailChange('billiardsDetails', e)}
          placeholder="8-ball, 9-ball..."
          className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-yellow-500 transition"
        />
      </div>

      {/* SCORE */}
      <div className="flex items-center justify-center gap-6">

        <div className="flex flex-col items-center gap-2">
          <label className="text-xs text-gray-400">
            Racks Won
          </label>
          <input
            type="number"
            name="racksWon"
            value={formData.billiardsDetails?.racksWon || 0}
            onChange={(e) => handleDetailChange('billiardsDetails', e)}
            className="w-20 text-3xl font-bold text-center bg-[#1f1f1f] rounded-xl p-2 border border-gray-700 focus:border-yellow-500"
          />
        </div>

        <span className="text-4xl font-bold text-yellow-400">
          :
        </span>

        <div className="flex flex-col items-center gap-2">
          <label className="text-xs text-gray-400">
            Racks Lost
          </label>
          <input
            type="number"
            name="racksLost"
            value={formData.billiardsDetails?.racksLost || 0}
            onChange={(e) => handleDetailChange('billiardsDetails', e)}
            className="w-20 text-3xl font-bold text-center bg-[#1f1f1f] rounded-xl p-2 border border-gray-700 focus:border-yellow-500"
          />
        </div>

      </div>
    </div>

    {/* NOTE */}
    <div>
      <label className="text-sm text-gray-400 mb-2 block">
        Note
      </label>
      <textarea
        name="note"
        value={formData.billiardsDetails?.note || ''}
        onChange={(e) => handleDetailChange('billiardsDetails', e)}
        rows={3}
        className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white resize-none focus:border-yellow-500 transition"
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
            className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-4 text-white focus:border-yellow-500 resize-none transition"
          />
        </div>

        {/* TAGS */}
        <div>
          <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
            <FiTag className="text-yellow-400" />
            Tags
          </label>
          <input
            name="tagsString"
            value={formData.tagsString}
            onChange={handleChange}
            className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-3 text-white focus:border-yellow-500 transition"
          />
        </div>

        {/* IMAGE AREA */}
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
            className="border-2 border-dashed border-gray-700 rounded-2xl p-8 sm:p-10 flex flex-col items-center cursor-pointer hover:border-yellow-500 hover:bg-[#1a1a1a] transition"
          >
            <FiImage className="text-3xl text-yellow-400 mb-3" />
            <span className="text-white font-semibold">
              Thêm ảnh mới
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {existingImages.map((url, index) => (
              <div
                key={`old-${index}`}
                className="relative group rounded-xl overflow-hidden border border-gray-700"
              >
                <button
                  type="button"
                  onClick={() => handleRemoveExistingImage(index)}
                  className="absolute top-2 right-2 bg-black/70 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-red-500"
                >
                  <FiX size={14} />
                </button>
                <img
                  src={url}
                  className="w-full h-28 sm:h-32 object-cover"
                />
              </div>
            ))}

            {previewUrls.map((url, index) => (
              <div
                key={`new-${index}`}
                className="relative group rounded-xl overflow-hidden border-2 border-yellow-500 border-dashed"
              >
                <button
                  type="button"
                  onClick={() => handleRemoveNewImage(index)}
                  className="absolute top-2 right-2 bg-black/70 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-red-500"
                >
                  <FiX size={14} />
                </button>
                <img
                  src={url}
                  className="w-full h-28 sm:h-32 object-cover"
                />
              </div>
            ))}
          </div>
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
            className={`w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition ${
              loading
                ? 'bg-yellow-700'
                : 'bg-gradient-to-r from-yellow-500 to-amber-400 hover:scale-105'
            }`}
          >
            <FiEdit />
            {loading ? 'Updating...' : 'Update Activity'}
          </button>
        </div>

      </form>
    </div>
  </div>
);

};

export default AdminActivityEdit;
