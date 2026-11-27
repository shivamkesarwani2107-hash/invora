
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const InvitationPreview = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Data can arrive in multiple formats
  const state = location.state || {};

  const invitationData =
    state.invitationData ||
    state.data ||
    state;

  const occasion =
    invitationData.occasion ||
    invitationData.selectedOccasion ||
    invitationData.eventType ||
    "Celebration";

  const title = invitationData.customOccasion || occasion;

  // Names according to occasion
  const names = {
    Wedding: [
      invitationData.brideName || invitationData.bride || "Bride",
      invitationData.groomName || invitationData.groom || "Groom",
    ],

    Engagement: [
      invitationData.partnerOne || "Partner One",
      invitationData.partnerTwo || "Partner Two",
    ],

    Anniversary: [
      invitationData.partnerOne || "Partner One",
      invitationData.partnerTwo || "Partner Two",
    ],

    Haldi: [
      invitationData.brideName || invitationData.bride || "Bride",
      invitationData.groomName || invitationData.groom || "Groom",
    ],

    Mehndi: [
      invitationData.brideName || invitationData.bride || "Bride",
      invitationData.groomName || invitationData.groom || "Groom",
    ],

    Sangeet: [
      invitationData.brideName || invitationData.bride || "Bride",
      invitationData.groomName || invitationData.groom || "Groom",
    ],

    Reception: [
      invitationData.brideName || invitationData.bride || "Bride",
      invitationData.groomName || invitationData.groom || "Groom",
    ],
  };

  const coupleNames = names[occasion];

  const singleName =
    invitationData.celebrantName ||
    invitationData.parentOne ||
    invitationData.familyName ||
    invitationData.graduateName ||
    invitationData.honoreeName ||
    invitationData.hostName ||
    "You are invited";

  const formatDate = (date) => {
    if (!date) return "Your special date";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const isCoupleOccasion = Boolean(coupleNames);

  return (
    <div className="min-h-screen bg-[#f7f3ed] text-[#40342a] px-4 py-8 md:px-8">

      {/* HEADER */}
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-10">
        <Link to="/" className="text-3xl font-serif">
          invora<span className="text-[#b89a76]">.</span>
        </Link>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="text-sm text-[#88745d] hover:text-[#40342a]"
        >
          ← Back
        </button>
      </header>

      {/* TITLE */}
      <div className="text-center mb-10">
        <p className="text-xs tracking-[4px] uppercase text-[#aa8b64]">
          YOUR INVITATION
        </p>

        <h1 className="text-4xl md:text-6xl font-serif mt-4">
          Made with love.
        </h1>

        <p className="text-[#958575] mt-3">
          Preview your invitation before sharing it.
        </p>
      </div>

      {/* INVITATION */}
      <main className="max-w-3xl mx-auto">

        <div className="bg-[#e9dfd0] p-3 md:p-6 rounded-3xl shadow-xl">

          <article
            className="bg-[#fffaf3] border border-[#c7a878] min-h-[650px] md:min-h-[750px] p-8 md:p-16 flex flex-col items-center justify-center text-center relative"
          >

            <div className="absolute inset-3 border border-[#dfcba7] pointer-events-none" />

            <div className="relative z-10 w-full">

              {/* TOP */}
              <p className="uppercase tracking-[4px] text-xs text-[#a88958]">
                YOU ARE CORDIALLY INVITED
              </p>

              <div className="text-[#c3a16b] text-3xl my-6">
                ✧
              </div>

              {/* OCCASION */}
              <h1 className="font-serif text-4xl md:text-6xl text-[#514033]">
                {title}
              </h1>

              <p className="uppercase tracking-[3px] text-xs text-[#988363] mt-6">
                {isCoupleOccasion
                  ? "Together with our families"
                  : "Join us for a beautiful celebration"}
              </p>

              {/* NAMES */}
              {isCoupleOccasion ? (
                <div className="mt-10">
                  <h2 className="font-serif text-4xl md:text-5xl break-words">
                    {coupleNames[0]}
                  </h2>

                  <p className="text-[#b49361] font-serif text-4xl my-5">
                    &
                  </p>

                  <h2 className="font-serif text-4xl md:text-5xl break-words">
                    {coupleNames[1]}
                  </h2>
                </div>
              ) : (
                <h2 className="font-serif text-3xl md:text-5xl mt-10 break-words">
                  {singleName}
                </h2>
              )}

              {/* MESSAGE */}
              <div className="w-20 border-t border-[#c3a16b] mx-auto my-10" />

              <p className="max-w-lg mx-auto leading-8 text-[#786750] whitespace-pre-wrap">
                {invitationData.description ||
                  invitationData.message ||
                  "We would be delighted to have you join us and make this beautiful occasion even more memorable."}
              </p>

              {/* EVENT DETAILS */}
              <div className="mt-10 space-y-4">

                {invitationData.eventDate || invitationData.date ? (
                  <p className="font-serif text-xl md:text-2xl">
                    {formatDate(
                      invitationData.eventDate || invitationData.date
                    )}
                  </p>
                ) : null}

                {(invitationData.eventTime || invitationData.time) && (
                  <p className="text-[#88745d]">
                    {invitationData.eventTime || invitationData.time}
                  </p>
                )}

                {(invitationData.venue || invitationData.address) && (
                  <div className="mt-6">
                    <p className="font-serif text-xl">
                      {invitationData.venue}
                    </p>

                    <p className="text-sm text-[#88745d] mt-2 whitespace-pre-wrap">
                      {invitationData.address}
                    </p>
                  </div>
                )}
              </div>

              {/* HOST DETAILS */}
              {invitationData.hostName && (
                <p className="mt-8 text-sm text-[#88745d]">
                  Hosted by {invitationData.hostName}
                </p>
              )}

              {invitationData.brideFamily && (
                <p className="mt-3 text-sm">
                  {invitationData.brideFamily}
                </p>
              )}

              {invitationData.groomFamily && (
                <p className="mt-2 text-sm">
                  {invitationData.groomFamily}
                </p>
              )}

              <div className="text-[#c3a16b] text-3xl mt-10">
                ✧
              </div>

              <p className="uppercase tracking-[3px] text-xs text-[#a88958] mt-3">
                Your presence means everything
              </p>

            </div>
          </article>
        </div>

        {/* ACTIONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="py-4 rounded-full border border-[#c7b49b] text-[#65513b] hover:bg-white transition"
          >
            ← Edit details
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="py-4 rounded-full bg-[#403126] text-white hover:bg-[#725b42] transition"
          >
            Print invitation
          </button>

        </div>
      </main>

      <style>{`
        @media print {
          body {
            background: white !important;
          }

          header,
          button,
          .text-center.mb-10 {
            display: none !important;
          }

          article {
            min-height: 100vh !important;
            box-shadow: none !important;
          }
        }
      `}</style>

    </div>
  );
};

export default InvitationPreview;
