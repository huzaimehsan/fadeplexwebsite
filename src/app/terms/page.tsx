import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of use", description: "The terms for using Fadeplex.", robots: { index: false } };

export default function Terms() {
  return (
    <LegalPage cover="terms" alt="Barber in a waistcoat with scissors in his belt"
      title="Terms of use"
      intro="The sample terms for using the Fadeplex app and this website."
      sections={[
        { title: "Using Fadeplex", body: ["Fadeplex would help customers find and request appointments with independent barbers, hairstylists and salons. You would need to be an adult and give accurate information when you create an account."] },
        { title: "Booking requests", body: ["A booking request is not an appointment until the professional approves it. A professional may approve or decline any request.", "If you need to change or cancel, you would do it in the app or by messaging the professional as early as you can."] },
        { title: "Prices and payment", body: ["Professionals set their own prices. Customers pay the professional directly at the shop, and Fadeplex is not part of that payment."] },
        { title: "Services", body: ["Each professional would be responsible for the services they provide, and for holding any license their state requires."] },
        { title: "Subscriptions for professionals", body: ["Paid plans would renew every month until they are canceled. You could cancel anytime in Settings, and the plan would stay active until the end of the paid month."] },
        { title: "Reviews, messages and videos", body: ["Post only content that is yours, honest and respectful. We could remove content that breaks these terms or the law."] },
        { title: "Ending an account", body: ["You could close your account at any time. We could suspend an account that puts other people at risk or breaks these terms."] },
        { title: "Liability and disputes", body: ["Limits on liability, governing law and the way disputes are settled will be written by a lawyer before launch."] },
      ]}
    />
  );
}
