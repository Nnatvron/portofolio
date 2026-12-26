
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Mail } from "lucide-react";
import {
  User,
  MessageSquare,
  Pin,
  PinOff,
  Send,
  Github,
  Linkedin,
  Instagram,
  ArrowUpRight,
  Globe,
  Sparkles,
  Clock3,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

import ContactCSS from "./../Contact/Contact.module.css";
import { db } from "/src/firebaseConfig.js";

import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  doc,
  setDoc,
} from "firebase/firestore";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
  });

  const [chatMessages, setChatMessages] = useState([]);
  const [pinnedMessage, setPinnedMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [typing, setTyping] = useState(false);

  const chatEndRef = useRef(null);

  // AOS
  useEffect(() => {
AOS.init({
  duration: 850,
  easing: "ease-out-cubic",
  once: false,
  mirror: true,
  offset: 100,
  anchorPlacement: "top-bottom",
  debounceDelay: 50,
  throttleDelay: 99,
});
  }, []);

  // Realtime messages
  useEffect(() => {
    const messagesQuery = query(
      collection(db, "messages"),
      orderBy("timestamp", "asc")
    );

    const unsubscribe = onSnapshot(
      messagesQuery,
      (snapshot) => {
        const messages = snapshot.docs.map((messageDoc) => ({
          id: messageDoc.id,
          ...messageDoc.data(),
        }));

        setChatMessages(messages);
      },
      (error) => {
        console.error("Realtime Chat Error:", error);
      }
    );

    return () => unsubscribe();
  }, []);

  // Realtime pinned message
  useEffect(() => {
    const pinnedRef = doc(db, "system", "pinned");

    const unsubscribe = onSnapshot(
      pinnedRef,
      (snapshot) => {
        setPinnedMessage(
          snapshot.exists() ? snapshot.data() : null
        );
      },
      (error) => {
        console.error("Pinned Message Error:", error);
      }
    );

    return () => unsubscribe();
  }, []);

// Auto scroll hanya di dalam chat
useEffect(() => {
  const chatBody = chatEndRef.current?.parentElement;

  if (!chatBody) return;

  chatBody.scrollTo({
    top: chatBody.scrollHeight,
    behavior: "smooth",
  });
}, [chatMessages, typing]);

  // Success notification
  useEffect(() => {
    if (!success) return;

    const timer = setTimeout(() => {
      setSuccess("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [success]);

  // Input change
  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (success) setSuccess("");
  };

  // Send public message
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.message.trim()) {
      return;
    }

    setIsLoading(true);
    setSuccess("");
    setTyping(true);

    const newMessage = {
      sender: formData.name.trim(),
      text: formData.message.trim(),
      timestamp: new Date(),
    };

    try {
      await addDoc(collection(db, "messages"), newMessage);

      // Email notification (optional service)
      try {
        await axios.post(
          "http://localhost:5000/send-email",
          {
            name: newMessage.sender,
            message: newMessage.text,
          }
        );
      } catch {
        console.warn(
          "Email service offline. Firebase message tetap tersimpan."
        );
      }

      setFormData({
        name: "",
        message: "",
      });

      setSuccess("Your message has been published successfully.");
    } catch (error) {
      console.error("Firebase Error:", error);
      setSuccess("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
      setTyping(false);
    }
  };

  // Unpin message
  const unpinMessage = async () => {
    try {
      await setDoc(doc(db, "system", "pinned"), {});
      setPinnedMessage(null);
    } catch (error) {
      console.error("Unpin Error:", error);
    }
  };

  // Avatar
  const getAvatar = (name) => {
    return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
      name || "Guest"
    )}`;
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    if (!timestamp) return "";

    const date = timestamp?.toDate
      ? timestamp.toDate()
      : new Date(timestamp);

    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <section id="contact" className={ContactCSS.contact}>
      <div className={ContactCSS.contact_container}>

        {/* SECTION HEADING */}
        <div
          className={ContactCSS.section_heading}
          data-aos="fade-up"
        >
          <span className={ContactCSS.section_eyebrow}>
            <span className={ContactCSS.eyebrow_line}></span>
            CONTACT & CONNECT
            <span className={ContactCSS.eyebrow_line}></span>
          </span>

          <h2>
            Let's <span>Connect.</span>
          </h2>

          <p>
            Have something in mind? I'd love to hear from you.
          </p>
        </div>

        {/* MAIN LAYOUT */}
        <div className={ContactCSS.contact_grid}>

          {/* LEFT: CONTACT INFORMATION */}
          <aside
            className={ContactCSS.contact_info}
            data-aos="fade-right"
          >
            <div className={ContactCSS.info_top}>
              <span className={ContactCSS.card_index}>
                01 / GET IN TOUCH
              </span>

              <div className={ContactCSS.info_icon}>
                <MessageSquare size={23} />
              </div>

              <h3>
                Let's build
                <br />
                something <span>great.</span>
              </h3>

              <p className={ContactCSS.info_description}>
                Got an idea, a project, or an opportunity?
                I'm always open to meaningful conversations
                and creative collaborations.
              </p>
            </div>

            {/* AVAILABILITY */}
            <div className={ContactCSS.availability}>
              <span className={ContactCSS.availability_dot}></span>

              <div>
                <strong>Open for opportunities</strong>
                <span>Freelance & Collaboration</span>
              </div>

              <ArrowUpRight size={18} />
            </div>

            {/* SOCIAL LINKS */}
            <div className={ContactCSS.social_section}>
              <span className={ContactCSS.social_label}>
                FIND ME ELSEWHERE
              </span>

              <a
                href="https://github.com/Nnatvron"
                target="_blank"
                rel="noreferrer"
                className={ContactCSS.social_link}
              >
                <span className={ContactCSS.social_icon}>
                  <Github size={19} />
                </span>

                <span className={ContactCSS.social_text}>
                  <strong>GitHub</strong>
                  <small>Explore my projects</small>
                </span>

                <ArrowUpRight size={17} />
              </a>

              <a
                href="https://www.linkedin.com/in/natravell-sitra-319162457/"
                target="_blank"
                rel="noreferrer"
                className={ContactCSS.social_link}
              >
                <span className={ContactCSS.social_icon}>
                  <Linkedin size={19} />
                </span>

                <span className={ContactCSS.social_text}>
                  <strong>LinkedIn</strong>
                  <small>Let's connect professionally</small>
                </span>

                <ArrowUpRight size={17} />
              </a>

<a
  href="mailto:natravelsitra07@gmail.com"
  className={ContactCSS.social_link}
>
  <span className={ContactCSS.social_icon}>
    <Mail size={19} />
  </span>

  <span className={ContactCSS.social_text}>
    <strong>Gmail</strong>
    <small>Send me an email</small>
  </span>

  <ArrowUpRight size={17} />
</a>
            </div>

            {/* BOTTOM NOTE */}
            <div className={ContactCSS.info_footer}>
              <Sparkles size={16} />

              <span>
                Build. Innovate. Grow.
              </span>
            </div>
          </aside>

          {/* RIGHT: PUBLIC LIVE CHAT */}
          <div
            className={ContactCSS.chat_card}
            data-aos="fade-left"
            data-aos-delay="150"
          >
            {/* CHAT HEADER */}
            <div className={ContactCSS.chat_header}>
              <div className={ContactCSS.chat_header_left}>
                <div className={ContactCSS.chat_header_icon}>
                  <Globe size={20} />
                </div>

                <div>
                  <h3>Community Chat</h3>
                  <p>Share your thoughts with everyone</p>
                </div>
              </div>

              <div className={ContactCSS.chat_live_status}>
                <span></span>
                LIVE
              </div>
            </div>

            {/* CHAT STATISTICS */}
            <div className={ContactCSS.chat_subheader}>
              <div>
                <MessageSquare size={14} />
                <span>
                  {chatMessages.length} messages
                </span>
              </div>

              <div>
                <Clock3 size={14} />
                <span>Public conversation</span>
              </div>
            </div>

            {/* STATIC PIN */}
            <div className={ContactCSS.pinned_fixed}>
              <div className={ContactCSS.pinned_icon}>
                <Pin size={15} />
              </div>

              <div className={ContactCSS.pinned_text}>
                <strong>Natravell Sitra</strong>
                <p>
                  Selamat datang! 👋 Thanks yang udah mampir!!
                </p>
              </div>
            </div>

            {/* FIREBASE PIN */}
            {pinnedMessage?.text && (
              <div className={ContactCSS.pinned_message}>
                <div className={ContactCSS.pinned_icon}>
                  <Pin size={15} />
                </div>

                <div className={ContactCSS.pinned_text}>
                  <strong>{pinnedMessage.sender}</strong>
                  <p>{pinnedMessage.text}</p>
                </div>

                <button
                  onClick={unpinMessage}
                  className={ContactCSS.unpin_button}
                  type="button"
                  aria-label="Unpin message"
                  title="Unpin message"
                >
                  <PinOff size={15} />
                </button>
              </div>
            )}

            {/* PUBLIC MESSAGE LIST */}
            <div className={ContactCSS.chat_body}>
              {chatMessages.length === 0 ? (
                <div className={ContactCSS.chat_empty}>
                  <div className={ContactCSS.empty_icon}>
                    <MessageSquare size={27} />
                  </div>

                  <h4>Start the conversation</h4>

                  <p>
                    Be the first to leave a message here.
                  </p>
                </div>
              ) : (
                chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={ContactCSS.message_item}
                  >
                    <img
                      src={getAvatar(msg.sender)}
                      alt={`${msg.sender} avatar`}
                      className={ContactCSS.message_avatar}
                      loading="lazy"
                    />

                    <div className={ContactCSS.message_content}>
                      <div className={ContactCSS.message_meta}>
                        <strong>{msg.sender || "Guest"}</strong>

                        <span>
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>

                      <div className={ContactCSS.message_bubble}>
                        {msg.text}
                      </div>
                    </div>
                  </div>
                ))
              )}

              {typing && (
                <div className={ContactCSS.message_item}>
                  <img
                    src={getAvatar("Guest")}
                    className={ContactCSS.message_avatar}
                    alt="Guest"
                  />

                  <div className={ContactCSS.typing_bubble}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* CHAT COMPOSER */}
            <div className={ContactCSS.chat_composer}>
              {success && (
                <div className={ContactCSS.chat_notification}>
                  {success}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className={ContactCSS.message_form}
              >
                <div className={ContactCSS.input_group}>
                  <User size={16} />

                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={40}
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className={ContactCSS.message_input_row}>
                  <input
                    id="message"
                    type="text"
                    placeholder="Write a message to everyone..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={500}
                    required
                    disabled={isLoading}
                  />

                  <button
                    type="submit"
                    disabled={
                      isLoading ||
                      !formData.name.trim() ||
                      !formData.message.trim()
                    }
                    aria-label="Send message"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </form>

              <div className={ContactCSS.composer_footer}>
                <span>
                  <Globe size={12} />
                  Messages are public
                </span>

                <span>
                  Be kind and respectful.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
