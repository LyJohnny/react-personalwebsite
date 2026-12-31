import workout from "../assets/app-screens/gymlog-workout.webp";
import lock from "../assets/app-screens/gymlog-lock.webp";
import history from "../assets/app-screens/gymlog-history.webp";
import exercise from "../assets/app-screens/gymlog-exercise.webp";
import recap from "../assets/app-screens/gymlog-recap.webp";
import watch from "../assets/app-screens/gymlog-watch.webp";
import valoStore from "../assets/app-screens/valo-store.webp";
import valoStats from "../assets/app-screens/valo-stats.webp";
import valoStorePhone from "../assets/app-screens/valo-phone-store.webp";
import valoStatsPhone from "../assets/app-screens/valo-phone-stats.webp";
import valoSkinsPhone from "../assets/app-screens/valo-phone-skins.webp";
import annotation from "../assets/app-screens/capture-annotation.webp";
import safari from "../assets/app-screens/capture-safari.webp";
import clipboard from "../assets/app-screens/capture-clipboard.webp";
import settings from "../assets/app-screens/capture-settings.webp";

export const GYMLOG_VIEWS = [
  { label: "Workout", image: workout, caption: "Log sets with a rest timer." },
  { label: "Lock screen", image: lock, caption: "Rest countdown and next set." },
  { label: "History", image: history, caption: "Past workouts by day." },
  { label: "Exercise guide", image: exercise, caption: "Drawings and how-to steps." },
  { label: "Year recap", image: recap, caption: "Every gym day of the year." },
  { label: "Apple Watch", image: watch, maxWidth: 208, caption: "Log sets from the wrist." },
];

export const VALOTRACKER_VIEWS = [
  { label: "Store", desktop: valoStore, mobile: valoStorePhone, caption: "Today's shop, bundles and the reset countdown. All screens show demo data." },
  { label: "Stats", desktop: valoStats, mobile: valoStatsPhone, caption: "Rank, K/D, accuracy and more, per act." },
  { label: "Skins", image: valoSkinsPhone, maxWidth: 280, caption: "Every skin, weapon by weapon, with owned ones counted." },
];

export const CAPTURE_VIEWS = [
  { label: "Annotation editor", image: annotation, caption: "Mark up a screenshot, then copy or save it." },
  { label: "Clipboard history", image: clipboard, caption: "Recent copies, one click to copy again." },
  { label: "Safari video controls", image: safari, caption: "Shortcuts to crop black bars, fill the window and split the screen." },
  { label: "Settings", image: settings, caption: "Permissions, clipboard history and recording options." },
];
