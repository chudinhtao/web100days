import Activity from "../models/Activity.js";

/**
 * CREATE
 */
export const createActivity = async (req, res) => {
  try {
    // Đảm bảo body luôn tồn tại
    const body = req.body || {};

    // =========================
    // 1️⃣ Xử lý ảnh từ multer
    // =========================
    const files = req.files || [];

    const imageArray = files.map(file => file.path);

    // =========================
    // 2️⃣ Parse tags nếu có
    // =========================
    let tags = [];

    if (body["tags"]) {
      tags = Array.isArray(body["tags"])
        ? body["tags"]
        : [body["tags"]];
    }

    // =========================
    // 3️⃣ Parse JSON fields nếu có
    // =========================
    let footballDetails = undefined;
    let billiardsDetails = undefined;

    if (body.footballDetails) {
      footballDetails = JSON.parse(body.footballDetails);
    }

    if (body.billiardsDetails) {
      billiardsDetails = JSON.parse(body.billiardsDetails);
    }

    // =========================
    // 4️⃣ Create activity
    // =========================
    const activity = await Activity.create({
      title: body.title,
      content: body.content,
      type: body.type,
      location: body.location,
      activityDate: body.activityDate,
      tags,
      images: imageArray,
      footballDetails,
      billiardsDetails
    });

    res.status(201).json({
      success: true,
      data: activity
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

/**
 * GET ALL (FEED)
 */
export const  getActivities = async (req, res) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 });
    res.json({ success: true, data: activities });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
/**
 * GET BY ID
 */
export const getActivityById = async (req, res) => {
  try {
    const { id } = req.params;

    // Tìm bài viết theo ID
    const activity = await Activity.findById(id);

    // Xử lý trường hợp truyền ID linh tinh hoặc bài viết đã bị xóa
    if (!activity) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    res.json({ success: true, data: activity });
  } catch (err) {
    // Nếu truyền ID không đúng format của MongoDB (24 ký tự hex) nó sẽ nhảy vào lỗi này
    res.status(500).json({ success: false, message: err.message });
  }
};
/**
 * UPDATE
 * Rule:
 * - admin: sửa tất
 * - user: chỉ sửa bài mình
 */
export const updateActivity = async (req, res) => {
  try {
    const { id } = req.params;

    const activity = await Activity.findById(id);
    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Not found",
      });
    }

    // =========================
    // 1️⃣ Xử lý ảnh cũ
    // =========================

    let existingImages = [];


if (req.body["existingImages"]) {
  existingImages = Array.isArray(req.body["existingImages"])
    ? req.body["existingImages"]
    : [req.body["existingImages"]];
}

// Nếu không có ảnh nào được gửi lại -> coi như user xoá hết
if (!req.body["existingImages"]) {
  existingImages = [];
}
console.log(existingImages);
activity.images = activity.images.filter(img =>
  existingImages.includes(img)
);


    // =========================
    // 2️⃣ Thêm ảnh mới
    // =========================

    const files = req.files || [];

    const newImages = files.map(file => (
   file.path
     
    ));

    activity.images = [...activity.images, ...newImages];

    // =========================
    // 3️⃣ Parse JSON fields
    // =========================

    if (req.body.footballDetails) {
      activity.footballDetails = JSON.parse(req.body.footballDetails);
    }

    if (req.body.billiardsDetails) {
      activity.billiardsDetails = JSON.parse(req.body.billiardsDetails);
    }

    // =========================
    // 4️⃣ Update text fields
    // =========================

    activity.title = req.body.title;
    activity.content = req.body.content;
    activity.type = req.body.type;
    activity.location = req.body.location;
    activity.activityDate = req.body.activityDate;

    // tags
    if (req.body["tags"]) {
      activity.tags = Array.isArray(req.body["tags"])
        ? req.body["tags"]
        : [req.body["tags"]];
    }

    const updated = await activity.save();

    res.json({
      success: true,
      data: updated,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/**
 * DELETE
 */
export const deleteActivity = async (req, res) => {
  try {
    const { id } = req.params;

    const activity = await Activity.findById(id);
    if (!activity) {
      return res.json({ success: false, message: "Not found" });
    }
    await Activity.findByIdAndDelete(id);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
