
// import { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";

// import api from "../api/api";

// import {
//   Phone,
//   Mail,
//   Send,
//   GraduationCap,
//   CheckCircle,
// } from "lucide-react";

// export default function ContactPage() {

//   const routerLocation = useLocation();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const [myMessages, setMyMessages] = useState([]);

//   useEffect(() => {

//     fetchMyMessages();

//   }, []);

//   useEffect(() => {

//     if (
//       routerLocation.state?.openNotification &&
//       routerLocation.state?.contactData
//     ) {

//       const targetId =
//         routerLocation.state.contactData.id;

//       setTimeout(() => {

//         const element =
//           document.getElementById(
//             `contact-reply-${targetId}`
//           );

//         if (element) {

//           element.scrollIntoView({
//             behavior: "smooth",
//             block: "center",
//           });

//           element.classList.add(
//             "ring-2",
//             "ring-red-400"
//           );

//           setTimeout(() => {

//             element.classList.remove(
//               "ring-2",
//               "ring-red-400"
//             );

//           }, 3000);
//         }

//       }, 700);
//     }

//   }, [myMessages, routerLocation]);

//   const fetchMyMessages = async () => {

//     try {

//       const res = await api.get(
//         "/contact-messages/my/"
//       );

//       setMyMessages(res.data);

//     } catch (error) {

//       console.log(error);
//     }
//   };

//   const handleChange = (e) => {

//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     if (
//       !formData.name.trim() ||
//       !formData.email.trim() ||
//       !formData.phone.trim() ||
//       !formData.message.trim()
//     ) {

//       alert("Please fill all required fields.");

//       return;
//     }

//     try {

//       await api.post(
//         "/contact-messages/",
//         formData
//       );

//       setSubmitted(true);

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         subject: "",
//         message: "",
//       });

//       fetchMyMessages();

//     } catch (error) {

//       console.error(error);

//       alert("Something went wrong.");
//     }
//   };

//   return (
//     <main className="min-h-screen overflow-hidden bg-[#f5f7fb]">

//       {/* HERO BANNER */}
//       <section className="bg-[#f5f7fb] py-5">

//         <div className="mx-auto max-w-[1400px] px-6">

//           <div className="relative overflow-hidden rounded-[28px] bg-[#071f4d]">

//             <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/10" />

//             <div className="absolute right-10 top-28 h-72 w-72 rounded-full bg-red-400/20" />

//             <div className="absolute right-28 top-14 h-80 w-80 rounded-full bg-blue-300/20" />

//             <div className="relative grid min-h-[440px] grid-cols-1 lg:grid-cols-[55%_45%]">

//               <div className="flex flex-col justify-center px-10 py-12 lg:px-20">

//                 <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
//                   <GraduationCap size={15} />
//                   Student Support
//                 </div>

//                 <h1 className="max-w-[650px] text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-[52px]">
//                   Get Support for Your Student Journey
//                 </h1>

//                 <p className="mt-5 max-w-[560px] text-sm leading-7 text-blue-50 md:text-base">
//                   Contact JustKlick for help with colleges, training institutes,
//                   overseas education, hostels and career-related student
//                   services.
//                 </p>

//               </div>

//               <div className="relative hidden items-center justify-center lg:flex">

//                 <div className="floating-image relative h-[330px] w-[330px]">

//                   <div className="absolute inset-0 rounded-full bg-blue-300/20 p-4">

//                     <div className="h-full w-full rounded-full bg-white/10 p-4">

//                       <img
//                         src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
//                         alt="Student support"
//                         className="h-full w-full rounded-full object-cover"
//                       />

//                     </div>
//                   </div>

//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CONTACT CONTENT */}
//       <section id="contact-form" className="px-6 py-10">

//         <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[36%_64%]">

//           <div className="space-y-5">

//             <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

//               <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
//                 Contact Details
//               </p>

//               <h2 className="mt-2 text-2xl font-extrabold text-[#071f4d]">
//                 Reach Our Team
//               </h2>

//               <div className="mt-5 space-y-3">

//                 <ContactItem
//                   icon={<Phone size={18} />}
//                   title="Phone"
//                   value="+91 90000 00000"
//                 />

//                 <ContactItem
//                   icon={<Mail size={18} />}
//                   title="Email"
//                   value="support@justklick.com"
//                 />

//               </div>
//             </div>
//           </div>

//           <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

//             {submitted ? (

//               <div className="flex min-h-[390px] flex-col items-center justify-center text-center">

//                 <div className="flex h-18 w-18 items-center justify-center rounded-full bg-green-50 text-green-600">
//                   <CheckCircle size={40} />
//                 </div>

//                 <h2 className="mt-5 text-2xl font-extrabold text-[#071f4d]">
//                   Message Sent Successfully
//                 </h2>

//                 <button
//                   type="button"
//                   onClick={() => setSubmitted(false)}
//                   className="mt-6 rounded-xl bg-red-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
//                 >
//                   Send Another Message
//                 </button>

//               </div>

//             ) : (

//               <>

//                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
//                   Send Message
//                 </p>

//                 <h2 className="mt-2 text-2xl font-extrabold text-[#071f4d]">
//                   Write to Us
//                 </h2>

//                 <form onSubmit={handleSubmit} className="mt-5 space-y-4">

//                   <div className="grid gap-4 md:grid-cols-2">

//                     <InputField
//                       label="Full Name"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Enter your name"
//                     />

//                     <InputField
//                       label="Email"
//                       name="email"
//                       type="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="Enter your email"
//                     />

//                     <InputField
//                       label="Phone"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Enter your phone number"
//                     />

//                     <InputField
//                       label="Subject"
//                       name="subject"
//                       value={formData.subject}
//                       onChange={handleChange}
//                       placeholder="College / Hostel / Training"
//                     />

//                   </div>

//                   <div>

//                     <label className="mb-2 block text-sm font-bold text-gray-700">
//                       Message
//                     </label>

//                     <textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       rows={4}
//                       placeholder="Tell us how we can help you..."
//                       className="w-full resize-none rounded-xl border border-gray-200 bg-[#fbfcff] px-4 py-3 text-sm outline-none"
//                     />

//                   </div>

//                   <button
//                     type="submit"
//                     className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-3 text-sm font-bold text-white md:w-auto"
//                   >
//                     <Send size={17} />
//                     Submit Message
//                   </button>

//                 </form>

//               </>
//             )}

//           </div>
//         </div>
//       </section>

//       {/* USER CONTACT HISTORY */}

//       {myMessages.length > 0 && (

//         <section className="px-6 pb-14">

//           <div className="mx-auto max-w-7xl">

//             <div className="mb-6">

//               <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
//                 Your Messages
//               </p>

//               <h2 className="mt-2 text-3xl font-extrabold text-[#071f4d]">
//                 Contact History & Replies
//               </h2>

//             </div>

//             <div className="space-y-5">

//               {myMessages.map((item) => (

//                 <div
//                   id={`contact-reply-${item.id}`}
//                   key={item.id}
//                   className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300"
//                 >

//                   <div className="flex items-center justify-between">

//                     <h3 className="text-xl font-extrabold text-[#071f4d]">
//                       {item.subject || "General Enquiry"}
//                     </h3>

//                     {item.admin_reply ? (

//                       <span className="rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
//                         Replied
//                       </span>

//                     ) : (

//                       <span className="rounded-full bg-yellow-100 px-4 py-2 text-xs font-bold text-yellow-700">
//                         Pending
//                       </span>

//                     )}

//                   </div>

//                   <p className="mt-4 text-sm leading-6 text-gray-600">
//                     {item.message}
//                   </p>

//                   {item.admin_reply && (

//                     <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 p-5">

//                       <div className="flex items-center justify-between">

//                         <h4 className="text-sm font-extrabold text-red-600">
//                           Admin Reply
//                         </h4>

//                         {!item.reply_seen && (

//                           <span className="rounded-full bg-red-500 px-3 py-1 text-[10px] font-bold text-white">
//                             New Reply
//                           </span>

//                         )}

//                       </div>

//                       <p className="mt-3 text-sm leading-6 text-gray-700">
//                         {item.admin_reply}
//                       </p>

//                     </div>

//                   )}

//                 </div>

//               ))}

//             </div>

//           </div>

//         </section>

//       )}

//     </main>
//   );
// }

// function ContactItem({ icon, title, value }) {

//   return (
//     <div className="flex gap-3 rounded-2xl p-2">

//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
//         {icon}
//       </div>

//       <div>

//         <h3 className="text-sm font-extrabold text-[#071f4d]">
//           {title}
//         </h3>

//         <p className="mt-0.5 text-sm leading-5 text-gray-600">
//           {value}
//         </p>

//       </div>

//     </div>
//   );
// }

// function InputField({
//   label,
//   name,
//   value,
//   onChange,
//   placeholder,
//   type = "text",
// }) {

//   return (
//     <div>

//       <label className="mb-2 block text-sm font-bold text-gray-700">
//         {label}
//       </label>

//       <input
//         name={name}
//         type={type}
//         value={value}
//         onChange={onChange}
//         placeholder={placeholder}
//         className="h-11 w-full rounded-xl border border-gray-200 bg-[#fbfcff] px-4 text-sm outline-none"
//       />

//     </div>
//   );
// }



// ContactPage.jsx

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import api from "../api/api";

import {
  Phone,
  Mail,
  Send,
  GraduationCap,
  CheckCircle,
} from "lucide-react";

export default function ContactPage() {

  const routerLocation = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const [myMessages, setMyMessages] = useState([]);

  useEffect(() => {

    fetchUserDetails();

    fetchMyMessages();

  }, []);

  useEffect(() => {

    if (
      routerLocation.state?.openNotification &&
      routerLocation.state?.contactData
    ) {

      const targetId =
        routerLocation.state.contactData.id;

      setTimeout(() => {

        const element =
          document.getElementById(
            `contact-reply-${targetId}`
          );

        if (element) {

          element.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });

          element.classList.add(
            "ring-2",
            "ring-red-400"
          );

          setTimeout(() => {

            element.classList.remove(
              "ring-2",
              "ring-red-400"
            );

          }, 3000);
        }

      }, 700);
    }

  }, [myMessages, routerLocation]);

  const fetchUserDetails = async () => {

    try {

      const res = await api.get(
        "/accounts/profile/"
      );

      setFormData((prev) => ({
        ...prev,
        name: res.data.name || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
      }));

    } catch (error) {

      console.log(error);
    }
  };

  const fetchMyMessages = async () => {

    try {

      const res = await api.get(
        "/contact-messages/my/"
      );

      setMyMessages(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {

      alert("Please fill all required fields.");

      return;
    }

    try {

      await api.post(
        "/contact-messages/",
        formData
      );

      setSubmitted(true);

      setFormData((prev) => ({
        ...prev,
        subject: "",
        message: "",
      }));

      fetchMyMessages();

    } catch (error) {

      console.error(error);

      alert("Something went wrong.");
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f7fb]">

      {/* HERO BANNER */}
      <section className="bg-[#f5f7fb] py-5">

        <div className="mx-auto max-w-[1400px] px-6">

          <div className="relative overflow-hidden rounded-[28px] bg-[#071f4d]">

            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/10" />

            <div className="absolute right-10 top-28 h-72 w-72 rounded-full bg-red-400/20" />

            <div className="absolute right-28 top-14 h-80 w-80 rounded-full bg-blue-300/20" />

            <div className="relative grid min-h-[440px] grid-cols-1 lg:grid-cols-[55%_45%]">

              <div className="flex flex-col justify-center px-10 py-12 lg:px-20">

                <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
                  <GraduationCap size={15} />
                  Student Support
                </div>

                <h1 className="max-w-[650px] text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-[52px]">
                  Get Support for Your Student Journey
                </h1>

                <p className="mt-5 max-w-[560px] text-sm leading-7 text-blue-50 md:text-base">
                  Contact JustKlick for help with colleges, training institutes,
                  overseas education, hostels and career-related student
                  services.
                </p>

              </div>

              <div className="relative hidden items-center justify-center lg:flex">

                <div className="floating-image relative h-[330px] w-[330px]">

                  <div className="absolute inset-0 rounded-full bg-blue-300/20 p-4">

                    <div className="h-full w-full rounded-full bg-white/10 p-4">

                      <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
                        alt="Student support"
                        className="h-full w-full rounded-full object-cover"
                      />

                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section id="contact-form" className="px-6 py-10">

        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[36%_64%]">

          {/* LEFT SIDE */}
          <div className="space-y-5">

            <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                Contact Details
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-[#071f4d]">
                Reach Our Team
              </h2>

              <div className="mt-5 space-y-3">

                <ContactItem
                  icon={<Phone size={18} />}
                  title="Phone"
                  value="+91 90000 00000"
                />

                <ContactItem
                  icon={<Mail size={18} />}
                  title="Email"
                  value="support@justklick.com"
                />

              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

            {submitted ? (

              <div className="flex min-h-[390px] flex-col items-center justify-center text-center">

                <div className="flex h-18 w-18 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <CheckCircle size={40} />
                </div>

                <h2 className="mt-5 text-2xl font-extrabold text-[#071f4d]">
                  Message Sent Successfully
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                  Our support team will contact you soon.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl bg-red-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
                >
                  Send Another Message
                </button>

              </div>

            ) : (

              <>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                  Send Message
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-[#071f4d]">
                  Write to Us
                </h2>

                <form
                  onSubmit={handleSubmit}
                  className="mt-5 space-y-4"
                >

                  <div className="grid gap-4 md:grid-cols-2">

                    <InputField
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      readOnly
                    />

                    <InputField
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      readOnly
                    />

                    <InputField
                      label="Phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      readOnly
                    />

                    <InputField
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="College / Hostel / Training"
                    />

                  </div>

                  <div>

                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Message
                    </label>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us how we can help you..."
                      className="w-full resize-none rounded-xl border border-gray-200 bg-[#fbfcff] px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
                    />

                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600 md:w-auto"
                  >
                    <Send size={17} />
                    Submit Message
                  </button>

                </form>

              </>
            )}

          </div>
        </div>
      </section>

      {/* USER CONTACT HISTORY */}

      {myMessages.length > 0 && (

        <section className="px-6 pb-14">

          <div className="mx-auto max-w-7xl">

            <div className="mb-6">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                Your Messages
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-[#071f4d]">
                Contact History & Replies
              </h2>

            </div>

            <div className="space-y-5">

              {myMessages.map((item) => (

                <div
                  id={`contact-reply-${item.id}`}
                  key={item.id}
                  className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300"
                >

                  <div className="flex items-center justify-between">

                    <h3 className="text-xl font-extrabold text-[#071f4d]">
                      {item.subject || "General Enquiry"}
                    </h3>

                    {item.admin_reply ? (

                      <span className="rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
                        Replied
                      </span>

                    ) : (

                      <span className="rounded-full bg-yellow-100 px-4 py-2 text-xs font-bold text-yellow-700">
                        Pending
                      </span>

                    )}

                  </div>

                  <p className="mt-4 text-sm leading-6 text-gray-600">
                    {item.message}
                  </p>

                  {item.admin_reply && (

                    <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 p-5">

                      <div className="flex items-center justify-between">

                        <h4 className="text-sm font-extrabold text-red-600">
                          Admin Reply
                        </h4>

                        {!item.reply_seen && (

                          <span className="rounded-full bg-red-500 px-3 py-1 text-[10px] font-bold text-white">
                            New Reply
                          </span>

                        )}

                      </div>

                      <p className="mt-3 text-sm leading-6 text-gray-700">
                        {item.admin_reply}
                      </p>

                    </div>

                  )}

                </div>

              ))}

            </div>

          </div>

        </section>

      )}

    </main>
  );
}

function ContactItem({ icon, title, value }) {

  return (
    <div className="flex gap-3 rounded-2xl p-2">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
        {icon}
      </div>

      <div>

        <h3 className="text-sm font-extrabold text-[#071f4d]">
          {title}
        </h3>

        <p className="mt-0.5 text-sm leading-5 text-gray-600">
          {value}
        </p>

      </div>

    </div>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  readOnly = false,
}) {

  return (
    <div>

      <label className="mb-2 block text-sm font-bold text-gray-700">
        {label}
      </label>

      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none ${
          readOnly
            ? "cursor-not-allowed bg-gray-100 text-gray-500"
            : "bg-[#fbfcff]"
        }`}
      />

    </div>
  );
}