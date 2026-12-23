import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy policy", description: "How Fadeplex handles personal information.", robots: { index: false } };

export default function Privacy() {
  return (
    <LegalPage cover="privacy" alt="Stylist wrapping a section of hair in foil"
      title="Privacy policy"
      intro="How Fadeplex would collect, use and protect personal information."
      sections={[
        { title: "Information you give us", body: ["When you create an account, we would collect your name, email address, gender preference and password. Professionals would also add a photo, bio, shop details, services, prices and working hours.", "We would also keep what you create in the app, such as booking requests, notes, messages, reviews, photos and videos."] },
        { title: "Location", body: ["Your location would be used to show professionals near you. You could turn off location access in your phone settings and search by city or ZIP code instead."] },
        { title: "How we use information", body: ["We would use information to run the app, send booking requests, show updates about your appointments, answer questions and keep Fadeplex safe."] },
        { title: "What others can see", body: ["When you send a booking request, the professional would see your name, the service, the time and any note you add. A professional's profile, videos and reviews would be visible to customers.", "Service providers who help run the app would only receive the information they need to do that work."] },
        { title: "Keeping and deleting information", body: ["We would keep information while your account is open, and for as long as the law requires after that. You could ask us to delete your account."] },
        { title: "Your rights", body: ["Depending on the state you live in, you may have the right to see, correct, delete or receive a copy of your personal information."] },
        { title: "Children", body: ["Fadeplex would be for adults. A parent or guardian would make any booking for a child."] },
        { title: "Changes and contact", body: ["If this policy changes, we would post the new version here with its date. Contact details will be added before launch."] },
      ]}
    />
  );
}
