import Link from "next/link";
import { Legal, MailLink } from "@/components/studio/Legal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms and Conditions",
  description:
    "The terms for using the Marketing with Asmat website, booking a call and starting a project.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Legal
      title="Terms and conditions"
      summary="The terms for using this site. If we work together, our written agreement covers the project."
      sections={[
        ["Using this site", <p key="p">By using this site, you agree to these terms. Please don’t misuse it, try to break it or copy it to pass off as your own.</p>],
        ["Calls and messages", <p key="p">Reading the site, sending a message or booking a free call doesn’t make you a client and doesn’t commit either of us to anything.</p>],
        ["Starting a project", <p key="p">A project starts when we both agree in writing, for example in a proposal, by email or on Upwork. That agreement covers the scope, fees and timing. If it says something different from this page, the agreement applies.</p>],
        ["Your accounts", <p key="p">You keep ownership of your ad accounts, store, pixel and CRM. Ad spend is paid to the ad platforms and is separate from my fee.</p>],
        ["Results", <p key="p">Case studies describe past work. They aren’t a promise that you’ll get the same result. See the <Link href="/disclaimer">disclaimer</Link>.</p>],
        ["Content", <p key="p">The writing and design on this site belong to Marketing with Asmat. Client names, logos and ads belong to their owners.</p>],
        ["Links to other sites", <p key="p">Some links go to sites I don’t run, such as Calendly, LinkedIn and Upwork. Their own terms apply there.</p>],
        ["Liability", <p key="p">The site is offered as it is. As far as the law allows, I’m not responsible for losses that come from relying on general information here.</p>],
        ["Changes and questions", <p key="p">I may update these terms, and the date at the top will change when I do. Questions go to <MailLink />.</p>],
      ]}
    />
  );
}
