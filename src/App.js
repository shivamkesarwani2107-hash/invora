
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Main pages
import Home from "./frontend/home";
import Wedding from "./frontend/wedding";
import Haldi from "./frontend/haldi";
import Mehndi from "./frontend/mehndi";
import Sangeet from "./frontend/sangeet";
import Reception from "./frontend/reception";
import Occasions from "./frontend/occasions";
import Templates from "./frontend/templates";
import Invite from "./frontend/invite";
import Birthday from "./frontend/birthday";
import Anniversary from "./frontend/anniversary";
import BabyShower from "./frontend/babyshower";
import Graduation from "./frontend/graduation";
import Farewell from "./frontend/farewell";
import Engagement from "./frontend/engagement";
import Housewarming from "./frontend/housewarming";

// Invitation Studio
import OccasionSelector from "./frontend/invitation/OccasionSelector";
import InvitationTemplates from "./frontend/invitation/InvitationTemplates";
import InvitationCreator from "./frontend/invitation/InvitationCreator";
import InvitationPreview from "./frontend/invitation/InvitationPreview";

// Existing invitation templates
import RoyalElegance from "./frontend/invitation/royalElegance";
import GardenRomance from "./frontend/invitation/gardenRomance";
import MinimalLove from "./frontend/invitation/minimalLove";
import GoldenMoments from "./frontend/invitation/goldenMoments";
import TheEternal from "./frontend/invitation/theEternal";
import ModernMuse from "./frontend/invitation/modernMuse";
import IvoryDreams from "./frontend/invitation/ivoryDreams";
import Mehfil from "./frontend/invitation/mehfil";
import SageSoul from "./frontend/invitation/sageSoul";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* MAIN OCCASION PAGES */}
        <Route path="/wedding" element={<Wedding />} />
        <Route path="/haldi" element={<Haldi />} />
        <Route path="/mehndi" element={<Mehndi />} />
        <Route path="/sangeet" element={<Sangeet />} />
        <Route path="/reception" element={<Reception />} />
        <Route path="/birthday" element={<Birthday />} />
        <Route path="/anniversary" element={<Anniversary />} />
        <Route path="/baby-shower" element={<BabyShower />} />
        <Route path="/graduation" element={<Graduation />} />
        <Route path="/farewell" element={<Farewell />} />
        <Route path="/engagement" element={<Engagement />} />
        <Route path="/housewarming" element={<Housewarming />} />

        {/* OTHER MAIN PAGES */}
        <Route path="/occasions" element={<Occasions />} />
        <Route path="/templates" element={<Templates />} />

        {/* INVITATION FLOW */}

        {/* Step 1: Select occasion */}
        <Route
          path="/invite"
          element={<OccasionSelector />}
        />

        {/* Step 2: Occasion templates */}
        <Route
          path="/invite/:occasionId"
          element={<InvitationTemplates />}
        />

        {/* Step 3: Invitation editor */}
        <Route
          path="/create/:occasionId/:templateId"
          element={<InvitationCreator />}
        />

        {/* Invitation details form */}
        <Route
          path="/invite/details"
          element={<Invite />}
        />

        {/* Final invitation preview */}
        <Route
          path="/invite/preview"
          element={<InvitationPreview />}
        />

        {/* EXISTING INVITATION TEMPLATES */}
        <Route
          path="/create/royal-elegance"
          element={<RoyalElegance />}
        />

        <Route
          path="/create/garden-romance"
          element={<GardenRomance />}
        />

        <Route
          path="/create/minimal-love"
          element={<MinimalLove />}
        />

        <Route
          path="/create/golden-moments"
          element={<GoldenMoments />}
        />

        <Route
          path="/create/the-eternal"
          element={<TheEternal />}
        />

        <Route
          path="/create/modern-muse"
          element={<ModernMuse />}
        />

        <Route
          path="/create/ivory-dreams"
          element={<IvoryDreams />}
        />

        <Route
          path="/create/mehfil"
          element={<Mehfil />}
        />

        <Route
          path="/create/sage-soul"
          element={<SageSoul />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
