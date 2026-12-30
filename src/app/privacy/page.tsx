import { Legal, MailLink } from "@/components/studio/Legal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "What information Marketing with Asmat receives when you visit the site, send a message or book a call, how it is used, and how to have it deleted.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Legal
      title="Privacy policy"
      summary="What I receive when you visit this site, contact me or book a call, and what I do with it."
      sections={[
        ["Who runs this site", <p key="p">Asmat Ullah runs this site as Marketing with Asmat. For any privacy question, email <MailLink />.</p>],
        ["What I receive", <ul key="p">
          <li><strong>When you book a call:</strong> the name, email and answers you enter in the calendar. Calendly runs the calendar and handles those details under its own privacy policy.</li>
          <li><strong>When you contact me:</strong> what you send by email, phone, WhatsApp, LinkedIn, Upwork or Fiverr. Those services also keep their own records.</li>
          <li><strong>When you visit the site:</strong> the company that hosts the site, Vercel, may process technical details such as your IP address, browser and the page you asked for, to deliver the site and keep it secure.</li>
        </ul>],
        ["How I use it", <p key="p">I use it to reply to you, hold the call and do the work we agree on. I don’t sell it or share it for advertising.</p>],
        ["Cookies", <p key="p">This site doesn’t set its own analytics or advertising cookies. Calendly may set cookies on the booking page, where its calendar loads.</p>],
        ["Client accounts", <p key="p">If we work together, I use the ad accounts, store and CRM you give me access to only for that work.</p>],
        ["How long I keep it", <p key="p">I keep messages and call notes while I need them to reply, do the work or meet legal duties. Then I delete them.</p>],
        ["Your choices", <p key="p">You can ask for a copy of what I have about you, a correction, or deletion. Email <MailLink /> and I’ll reply. Depending on where you live, the law may give you other rights too.</p>],
        ["Children", <p key="p">This site is for businesses. It isn’t meant for children, and I don’t knowingly collect their information.</p>],
        ["Changes", <p key="p">If this policy changes, I’ll update this page and the date at the top.</p>],
      ]}
    />
  );
}
