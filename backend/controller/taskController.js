const Task = require("../models/Task");


exports.createTask = async (req, res) => {
  try {
    const task = new Task({
      ...req.body,
      user: req.user.id,
    });

    await task.save();

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ msg: "Error creating task", error: error.message });
  }
};


exports.getTasks = async (req, res) => {
  try {
    const { search, category, status } = req.query;

    let filter = { user: req.user.id };

    // ✅ SEARCH
    if (search && search.trim() !== "") {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    // ✅ CATEGORY FIX (IMPORTANT)
    if (category && category !== "All") {
  filter.category = { $regex: `^${category}$`, $options: "i" };
}
    // ✅ STATUS
    if (status !== undefined && status !== "") {
      filter.completed = status === "true";
    }

    const tasks = await Task.find(filter);
    res.json(tasks);

  } catch (err) {
    res.status(500).json({ msg: "Error fetching tasks" });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching task", error: error.message });
  }
};


exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ msg: "Error updating task", error: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json({ msg: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Error deleting task", error: error.message });
  }
};
