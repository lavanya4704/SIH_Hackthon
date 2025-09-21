import React, { useState } from "react";
import { Box, IconButton, Paper, TextField, Button, Typography } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";  // Icon for chat button
import CloseIcon from "@mui/icons-material/Close";  // Icon for close button
import SendIcon from "@mui/icons-material/Send";  // Icon for send button

export default function Languages() {
  const translations = {
    en: {
      botTitle: "Tourism Assistant",
      botWelcome: "Hi! I can help you explore Jharkhand. Ask me about places, hotels, or temples!",
      botFalls: "Some famous falls are Dassam, Jonha, Hirni, and Hundru Falls.",
      botTemple: "The Baidyanath Temple in Deoghar is very famous.",
      botDefault: "I’m still learning! Could you ask about falls or temples?",
      botPlaceholder: "Type your question...",
      questions: [
        "What are the famous falls in Jharkhand?",
        "Tell me about famous temples.",
        "Where can I go for sightseeing?"
      ]
    },
    hi: {
      botTitle: "पर्यटन सहायक",
      botWelcome: "नमस्ते! मैं झारखंड के पर्यटन में आपकी मदद कर सकता हूं।",
      botFalls: "प्रसिद्ध झरने हैं - दसम, जोन्हा, हिरनी और हुंडरू।",
      botTemple: "देवघर का बैद्यनाथ मंदिर बहुत प्रसिद्ध है।",
      botDefault: "मैं अभी सीख रहा हूं। कृपया झरनों या मंदिरों के बारे में पूछें।",
      botPlaceholder: "अपना सवाल टाइप करें...",
      questions: [
        "झारखंड में प्रसिद्ध झरने कौन से हैं?",
        "प्रसिद्ध मंदिरों के बारे में बताएं।",
        "मैं कहां घूमने जा सकता हूं?"
      ]
    },
    te: {
      botTitle: "పర్యాటక సహాయకుడు",
      botWelcome: "హాయ్! నేను జార్ఖండ్ పర్యటనలో మీకు సహాయం చేయగలను. జలపాతాలు, దేవాలయాల గురించి అడగండి.",
      botFalls: "ప్రసిద్ధ జలపాతాలు - దసమ్, జోన్హా, హిర్ని, హుండ్రు జలపాతాలు.",
      botTemple: "దేవఘర్‌లోని బైజ్యనాథ్ దేవాలయం చాలా ప్రసిద్ధి.",
      botDefault: "నేను ఇంకా నేర్చుకుంటున్నాను! దయచేసి జలపాతాలు లేదా దేవాలయాల గురించి అడగండి.",
      botPlaceholder: "మీ ప్రశ్నను టైప్ చేయండి...",
      questions: [
        "జార్ఖండ్ లో ప్రసిద్ధ జలపాతాలు ఏమిటి?",
        "ప్రసిద్ధ దేవాలయాల గురించి చెప్పండి.",
        "నేను ఎక్కడి వద్ద దర్శనములకు వెళ్ళాలి?"
      ]
    }
  };

  const [lang, setLang] = useState("en");
  const t = translations[lang];

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ from: "bot", text: t.botWelcome }]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);

    let response = "";
    if (input.toLowerCase().includes("falls") || input.includes("झरने") || input.includes("జలపాతం")) {
      response = t.botFalls;
    } else if (input.toLowerCase().includes("temple") || input.includes("मंदिर") || input.includes("దేవాలయం")) {
      response = t.botTemple;
    } else {
      response = t.botDefault;
    }

    setMessages((prev) => [...prev, { from: "bot", text: response }]);
    setInput("");
  };

  const handleQuickQuestion = (question) => {
    setMessages([...messages, { from: "user", text: question }]);

    let response = "";
    if (question.includes("falls") || question.includes("झरने") || question.includes("జలపాతం")) {
      response = t.botFalls;
    } else if (question.includes("temple") || question.includes("मंदिर") || question.includes("దేవాలయం")) {
      response = t.botTemple;
    } else {
      response = t.botDefault;
    }

    setMessages((prev) => [...prev, { from: "bot", text: response }]);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!open && (
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: "linear-gradient(45deg, #4facfe, #00f2fe)",
            color: "#fff",
            "&:hover": { background: "#4facfe" }
          }}
        >
          <ChatIcon />
        </IconButton>
      )}

      {/* Chat Window */}
      {open && (
        <Paper
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            width: 330,
            height: 420,
            display: "flex",
            flexDirection: "column",
            boxShadow: 6,
            borderRadius: 3
          }}
        >
          {/* Header */}
          <Box
            sx={{
              background: "linear-gradient(45deg,#4facfe,#00f2fe)",
              color: "white",
              p: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <Typography variant="subtitle1">{t.botTitle}</Typography>
            <IconButton size="small" sx={{ color: "white" }} onClick={() => setOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Messages */}
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              p: 1,
              backgroundColor: "#f4f4f4"
            }}
          >
            {messages.map((msg, i) => (
              <Typography
                key={i}
                sx={{
                  textAlign: msg.from === "user" ? "right" : "left",
                  color: msg.from === "user" ? "#4facfe" : "#333",
                  backgroundColor: msg.from === "user" ? "#e0f7ff" : "#fff",
                  display: "inline-block",
                  px: 1.2,
                  py: 0.5,
                  borderRadius: 2,
                  m: 0.5
                }}
              >
                {msg.text}
              </Typography>
            ))}
          </Box>

          {/* Input */}
          <Box sx={{ display: "flex", p: 1, borderTop: "1px solid #ddd" }}>
            <TextField
              fullWidth
              size="small"
              placeholder={t.botPlaceholder}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <IconButton color="primary" onClick={handleSend}>
              <SendIcon />
            </IconButton>
          </Box>

          {/* Quick Questions */}
          <Box sx={{ p: 1, display: "flex", flexDirection: "column" }}>
            {t.questions.map((question, index) => (
              <Button
                key={index}
                variant="outlined"
                sx={{ mb: 1 }}
                onClick={() => handleQuickQuestion(question)}
              >
                {question}
              </Button>
            ))}
          </Box>

          {/* Language Switch */}
          <Box sx={{ display: "flex", justifyContent: "space-around", p: 1 }}>
            <Button size="small" onClick={() => { setLang("en"); setMessages([{ from: "bot", text: translations.en.botWelcome }]) }}>EN</Button>
            <Button size="small" onClick={() => { setLang("hi"); setMessages([{ from: "bot", text: translations.hi.botWelcome }]) }}>हिंदी</Button>
            <Button size="small" onClick={() => { setLang("te"); setMessages([{ from: "bot", text: translations.te.botWelcome }]) }}>తెలుగు</Button>
          </Box>
        </Paper>
      )}
    </>
  );
}
