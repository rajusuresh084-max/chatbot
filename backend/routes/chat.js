const express = require('express');
const auth = require('../middleware/auth');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const { callHuggingFace } = require('../services/huggingface');

const router = express.Router();

const CONTEXT_MESSAGE_LIMIT = 5;

// POST /api/chat/send
router.post('/send', auth, async (req, res) => {
  try {
    const { conversationId, message } = req.body;
    const userId = req.user._id;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    let conversation;
    
    if (conversationId) {
      conversation = await Conversation.findOne({ _id: conversationId, userId });
      if (!conversation) {
        return res.status(404).json({ error: 'Conversation not found.' });
      }
    } else {
      conversation = new Conversation({
        userId,
        title: message.slice(0, 50) + (message.length > 50 ? '...' : ''),
      });
      await conversation.save();
    }

    const userMessage = new Message({
      conversationId: conversation._id,
      role: 'user',
      content: message.trim(),
    });
    await userMessage.save();

    const previousMessages = await Message.find({ conversationId: conversation._id })
      .sort({ timestamp: -1 })
      .limit(CONTEXT_MESSAGE_LIMIT)
      .lean();

    const contextMessages = previousMessages.reverse().map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const aiResponse = await callHuggingFace(contextMessages);

    const assistantMessage = new Message({
      conversationId: conversation._id,
      role: 'assistant',
      content: aiResponse,
    });
    await assistantMessage.save();

    res.json({
      conversationId: conversation._id,
      userMessage: {
        id: userMessage._id,
        role: 'user',
        content: userMessage.content,
        timestamp: userMessage.timestamp,
      },
      assistantMessage: {
        id: assistantMessage._id,
        role: 'assistant',
        content: assistantMessage.content,
        timestamp: assistantMessage.timestamp,
      },
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message || 'Failed to process chat.' });
  }
});

// GET /api/chat/history/:conversationId
router.get('/history/:conversationId', auth, async (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user._id;

    const conversation = await Conversation.findOne({ _id: conversationId, userId });
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found.' });
    }

    const messages = await Message.find({ conversationId })
      .sort({ timestamp: 1 })
      .lean();

    res.json({
      conversation: {
        id: conversation._id,
        title: conversation.title,
        createdAt: conversation.createdAt,
      },
      messages: messages.map((m) => ({
        id: m._id,
        role: m.role,
        content: m.content,
        timestamp: m.timestamp,
      })),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/chat/conversations
router.get('/conversations', auth, async (req, res) => {
  try {
    const userId = req.user._id;

    const conversations = await Conversation.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      conversations: conversations.map((c) => ({
        id: c._id,
        title: c.title,
        createdAt: c.createdAt,
      })),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
