const Contact = require('../models/Contact');

// POST: Submit Contact Message
exports.submitMessage = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: 'Message sent successfully!', contact });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET: All Messages (Admin only)
exports.getAllMessages = async (req, res) => {
  try {
    const messages = await Contact.find();
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE: Cancel/Delete a Contact Message
exports.cancelMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Message not found" });
    }
    res.status(200).json({ message: "Message cancelled successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
