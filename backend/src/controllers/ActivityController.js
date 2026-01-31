import Activity from "../models/Activity.js";

/**
 * CREATE
 */
export const createActivity = async (req, res) => {
  try {
    const activity = await Activity.create(req.body);
    res.json({ success: true, data: activity });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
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
 * UPDATE
 * Rule:
 * - admin: sửa tất
 * - user: chỉ sửa bài mình
 */
export const updateActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, role } = req.body;

    const activity = await Activity.findById(id);
    if (!activity) {
      return res.json({ success: false, message: "Not found" });
    }

    if (role !== "admin" && activity.authorId !== userId) {
      return res.json({ success: false, message: "No permission" });
    }

    const updated = await Activity.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * DELETE
 */
export const deleteActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, role } = req.body;

    const activity = await Activity.findById(id);
    if (!activity) {
      return res.json({ success: false, message: "Not found" });
    }

    if (role !== "admin" && activity.authorId !== userId) {
      return res.json({ success: false, message: "No permission" });
    }

    await Activity.findByIdAndDelete(id);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
