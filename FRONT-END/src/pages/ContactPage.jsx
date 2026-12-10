import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Tag,
  User,
  Loader2,
  Clock,
  FileText,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { getMyContacts, submitContact } from "../../api";

const API_DATE = () => {
  const today = new Date();

  return `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
};

const ContactPage = () => {
  const navigate = useNavigate();
  const today = API_DATE();

  const [formData, setFormData] = useState({
    name: "",
    source: "Contact Form",
    date: today,
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [myContacts, setMyContacts] = useState([]);

  const sourceOptions = [
    "Contact Form",
    "Hire Me • Studio Pro",
    "Hire Me • Creator Cut",
    "Hire Me • Cinema Signature",
  ];

  const contactDetails = [
    {
      icon: Phone,
      title: "+91 96623 53241",
      subtitle: "(Call / WhatsApp)",
      href: "tel:+919662353241",
    },
    {
      icon: Mail,
      title: "sahebazeditz@gmail.com",
      subtitle: "(Email)",
      href: "mailto:sahebazeditz@gmail.com",
    },
    {
      icon: FaInstagram,
      title: "@sahebazeditz",
      subtitle: "(Instagram)",
      href: "https://instagram.com",
    },
    {
      icon: MapPin,
      title: "Ahmedabad, Gujarat",
      subtitle: "(India)",
      href: null,
    },
  ];

  // GET all inquiries of logged-in user
  const fetchMyContacts = async (showError = true) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMyContacts([]);
      return;
    }

    try {
      setIsFetching(true);

      const result = await getMyContacts();

      setMyContacts(result.contacts || []);
    } catch (error) {
      if (showError) {
        setErrorMessage(
          error.message || "Unable to load your inquiries."
        );
      }
    } finally {
      setIsFetching(false);
    }
  };

  // Automatically load inquiries when page opens
  useEffect(() => {
    fetchMyContacts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorMessage("");
    setSuccessMessage("");
  };

  // Submit new inquiry
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setErrorMessage("");
    setSuccessMessage("");

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitContact({
        name: formData.name.trim(),
        source: formData.source,
        date: formData.date,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      });

      setSuccessMessage(
        "Your inquiry has been submitted successfully."
      );

      setFormData({
        name: "",
        source: "Contact Form",
        date: today,
        email: "",
        phone: "",
        message: "",
      });

      // Refresh all inquiries after successful submission
      await fetchMyContacts(false);

    } catch (error) {
      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Copy inquiry ID
  const handleCopyId = async (id) => {
    try {
      await navigator.clipboard.writeText(id);
      setSuccessMessage("Inquiry ID copied successfully.");
    } catch (error) {
      setErrorMessage("Unable to copy inquiry ID.");
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#FFFDFB] overflow-hidden"
    >
      {/* HEADER */}
      <div className="relative bg-gradient-to-br from-[#FBF5EC] via-[#FFFDF9] to-[#F7E0BE] py-14 sm:py-16 border-b border-amber-200/60">

        <div className="pointer-events-none absolute -top-12 right-4 w-80 h-80 rounded-full border border-amber-300/50" />

        <div className="pointer-events-none absolute top-0 right-0 w-72 h-72 rounded-full bg-gradient-to-tr from-[#FF9800]/20 via-[#FFCA6B]/25 to-transparent blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-6">

          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-gray-950 tracking-tight">
              Contact Me
            </h2>

            <p className="mt-2.5 text-base sm:text-lg font-medium text-gray-800">
              Have a project in mind?
              <br />
              Let's talk!
            </p>
          </div>

          <div className="shrink-0 pr-1 sm:pr-6">
            <svg
              viewBox="0 0 140 120"
              className="w-28 sm:w-36 h-auto drop-shadow-lg"
              fill="none"
            >
              <path
                d="M12 86C24 88 34 83 40 76"
                stroke="#FF8C00"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />

              <path
                d="M124 22L22 56L54 69L124 22Z"
                fill="#FFC233"
              />

              <path
                d="M124 22L54 69L66 96L82 77L124 22Z"
                fill="#D94E00"
              />

              <path
                d="M124 22L66 96L54 69L124 22Z"
                fill="#FF9800"
                fillOpacity="0.65"
              />
            </svg>
          </div>

        </div>
      </div>

      {/* CONTACT FORM */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-10 pb-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">

          {/* CONTACT DETAILS */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#FFFDF9] to-[#FCF6EE] border border-amber-200/80 rounded-3xl p-6 sm:p-7 space-y-6 shadow-sm">

            {contactDetails.map((item, index) => {
              const IconComponent = item.icon;

              const content = (
                <div className="flex items-start gap-4 group">

                  <div className="w-11 h-11 rounded-2xl bg-[#FFF0DC] border border-amber-200/70 flex items-center justify-center text-[#FF6B00] shrink-0">
                    <IconComponent size={20} />
                  </div>

                  <div>
                    <p className="text-base sm:text-[17px] font-extrabold text-gray-950">
                      {item.title}
                    </p>

                    <p className="text-xs sm:text-sm font-medium text-gray-600 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                </div>
              );

              return item.href ? (
                <a
                  key={index}
                  href={item.href}
                  target={
                    item.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel="noreferrer"
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={index}>{content}</div>
              );
            })}

          </div>

          {/* FORM */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-amber-200/80 p-6 sm:p-8 shadow-sm">

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* NAME AND SOURCE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-700 mb-1.5">
                    Name *
                  </label>

                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-700"
                    />

                    <input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200 text-gray-950 text-sm font-semibold focus:outline-none focus:border-[#FF8C00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-700 mb-1.5">
                    Service / Source
                  </label>

                  <div className="relative">
                    <Tag
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-700"
                    />

                    <select
                      name="source"
                      value={formData.source}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200 text-gray-950 text-sm font-bold focus:outline-none focus:border-[#FF8C00]"
                    >
                      {sourceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              {/* EMAIL PHONE DATE */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-700 mb-1.5">
                    Email *
                  </label>

                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#FF7A00]"
                    />

                    <input
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email"
                      className="w-full pl-10 pr-3 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200 text-gray-950 text-sm font-semibold focus:outline-none focus:border-[#FF8C00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-700 mb-1.5">
                    Phone / WhatsApp
                  </label>

                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#FF7A00]"
                    />

                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className="w-full pl-10 pr-3 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200 text-gray-950 text-sm font-semibold focus:outline-none focus:border-[#FF8C00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-700 mb-1.5">
                    Preferred Date
                  </label>

                  <div className="relative">
                    <Calendar
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#FF7A00]"
                    />

                    <input
                      name="date"
                      type="date"
                      min={today}
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-10 pr-2 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200 text-gray-950 text-sm font-semibold focus:outline-none focus:border-[#FF8C00]"
                    />
                  </div>
                </div>

              </div>

              {/* MESSAGE */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-700 mb-1.5">
                  Project Details / Message *
                </label>

                <textarea
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FDFBF8] border border-amber-200 text-gray-950 text-sm font-medium focus:outline-none focus:border-[#FF8C00] resize-y"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRight size={19} />
                  </>
                )}
              </button>

              {errorMessage && (
                <div className="text-sm font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  {errorMessage}
                </div>
              )}

              {successMessage && (
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                  <CheckCircle2 size={18} />
                  {successMessage}
                </div>
              )}

            </form>
          </div>

        </div>

        {/* MY SUBMITTED INQUIRIES */}
        <div className="mt-12">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">

            <div>
              <h2 className="text-2xl font-black text-gray-950">
                My Submitted Inquiries
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                All your submitted contact requests.
              </p>
            </div>

            <div className="bg-amber-100 text-amber-900 px-5 py-3 rounded-xl">
              <span className="text-2xl font-black">
                {myContacts.length}
              </span>

              <span className="ml-2 text-sm font-bold">
                Total Submissions
              </span>
            </div>

          </div>

          {/* LOADING */}
          {isFetching ? (
            <div className="bg-white border border-amber-200 rounded-2xl p-8 text-center">

              <Loader2
                className="animate-spin mx-auto text-orange-600"
                size={30}
              />

              <p className="mt-3 text-gray-600 font-semibold">
                Loading your inquiries...
              </p>

            </div>

          ) : myContacts.length === 0 ? (

            /* EMPTY STATE */
            <div className="bg-white border border-amber-200 rounded-2xl p-8 text-center">

              <FileText
                size={35}
                className="mx-auto text-amber-600"
              />

              <h3 className="mt-3 font-bold text-gray-900">
                No inquiries found
              </h3>

              <p className="text-sm text-gray-600 mt-1">
                Your submitted inquiries will appear here.
              </p>

            </div>

          ) : (

            /* INQUIRY LIST */
            <div className="space-y-5">

              {myContacts.map((contact, index) => (

                <div
                  key={contact._id}
                  className="bg-white border border-amber-200 rounded-2xl p-5 sm:p-7 shadow-sm"
                >

                  {/* CARD HEADER */}
                  <div className="flex flex-col sm:flex-row justify-between gap-3 mb-5">

                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">
                        Inquiry #{index + 1}
                      </p>

                      <h3 className="text-lg font-black text-gray-950 mt-1">
                        {contact.source}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1 break-all">
                        ID: {contact._id}
                      </p>
                    </div>

                    <span className="w-fit h-fit inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-bold">
                      <Clock size={15} />
                      {contact.status || "Pending"}
                    </span>

                  </div>

                  {/* CONTACT INFORMATION */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                      <p className="text-xs uppercase font-bold text-gray-500">
                        Name
                      </p>

                      <p className="font-semibold text-gray-900 mt-1">
                        {contact.name}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase font-bold text-gray-500">
                        Email
                      </p>

                      <p className="font-semibold text-gray-900 mt-1 break-all">
                        {contact.email}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase font-bold text-gray-500">
                        Phone
                      </p>

                      <p className="font-semibold text-gray-900 mt-1">
                        {contact.phone || "Not provided"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase font-bold text-gray-500">
                        Preferred Date
                      </p>

                      <p className="font-semibold text-gray-900 mt-1">
                        {contact.date || "Not provided"}
                      </p>
                    </div>

                  </div>

                  {/* PROJECT MESSAGE */}
                  <div className="mt-5 pt-4 border-t border-amber-100">

                    <p className="text-xs uppercase font-bold text-gray-500 flex items-center gap-2">
                      <FileText size={15} />
                      Project Message
                    </p>

                    <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                      {contact.message}
                    </p>

                  </div>

                  {/* FOOTER */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-5 pt-4 border-t border-amber-100">

                    <p className="text-xs text-gray-500">
                      Submitted: {
                        contact.createdAt
                          ? new Date(contact.createdAt).toLocaleString()
                          : contact.date
                      }
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCopyId(contact._id)}
                      className="text-sm font-bold text-orange-700 hover:text-orange-900 underline w-fit"
                    >
                      Copy Inquiry ID
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* SOCIAL LINKS */}
        <div className="mt-10 flex flex-wrap items-center gap-4">

          <span className="text-base sm:text-lg font-extrabold text-gray-950">
            Follow Me:
          </span>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="w-10 h-10 rounded-xl bg-white border-2 border-[#FF8C00] flex items-center justify-center text-[#E1306C]"
          >
            <FaInstagram size={20} />
          </a>

        </div>

      </div>

      {/* BOTTOM WAVE */}
      <div className="pointer-events-none relative w-full h-12 sm:h-16 overflow-hidden">

        <svg
          viewBox="0 0 1440 110"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >

          <path
            d="M640 110C920 92 1160 32 1440 12V110H640Z"
            fill="#FFD494"
            fillOpacity="0.6"
          />

          <path
            d="M780 110C1030 88 1230 42 1440 28V110H780Z"
            fill="#FF9800"
            fillOpacity="0.9"
          />

        </svg>

      </div>

    </section>
  );
};

export default ContactPage;