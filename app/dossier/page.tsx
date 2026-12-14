import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutNotice } from "@/components/checkout-notice";
import { JsonLd } from "@/components/json-ld";
import { openGraphImage, twitterWithImage } from "@/lib/metadata";
import { pageJsonLd } from "@/lib/schema";

const title = "The Poyais working file";
const description =
  "A free ten-minute Poyais source exercise for a class or reading group. The optional $9 file covers the 1822 loan, four ships, and the disputed counts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/dossier" },
  openGraph: {
    ...openGraphImage,
    title,
    description,
    url: "/dossier",
  },
  twitter: {
    ...twitterWithImage,
    title,
    description,
  },
};

export default function DossierPage() {
  return (
    <article className="folio">
      <JsonLd
        data={pageJsonLd({
          type: "WebPage",
          path: "/dossier",
          name: title,
          description,
          partOfSite: true,
        })}
      />
      <h1 className="folio-title">
        The Poyais working file
      </h1>
      <div className="prose-page mt-8">
        <p>
          For teachers and reading groups. Read the{" "}
          <Link href="/stories/poyais-invented-country">free Poyais essay</Link>, then try this
          exercise together. You only need the essay and a sheet of paper.
        </p>
        <section className="source-practice" aria-labelledby="source-question">
          <p className="kicker">Free exercise · 10 minutes</p>
          <h2 id="source-question">What can a loan notice prove?</h2>
          <p>
            A London investor sees a loan offered in the name of Poyais.
            Does that mean a settler will find a working port when the ship arrives?
          </p>
          <ol>
            <li><strong>2 minutes.</strong> Write down one claim the loan notice supports and one it cannot establish.</li>
            <li><strong>5 minutes.</strong> In pairs, pick a second source to check the port. Who made it, and did they have a stake in selling the loan?</li>
            <li><strong>3 minutes.</strong> Compare answers. What would make you change your mind?</li>
          </ol>
          <details>
            <summary>Compare with the leader’s notes</summary>
            <p>
              The notice shows that someone advertised a loan. It cannot show what was on
              the coast. A dated ship’s log describing a landing would speak more directly
              to that question. A guidebook repeating the promoter’s claims would not
              give you a second, independent witness.
            </p>
          </details>
        </section>
        <h2>Want the figures for a second round?</h2>
        <p>
          Ask why accounts disagree about how many people sailed. The optional working file
          puts four ships, the competing estimates and their citations in one place for the
          discussion leader. It also sets out the terms of the 1822 loan.
        </p>
        <p>
          <strong>Price, when checkout is open:</strong> $9 USD, once. Not a subscription. You
          get an HTML file you can open or print: a reading aid, not a transcript pulled from the
          archive itself.
        </p>

        <CheckoutNotice />
        <p><a href="#refunds">Read the refund terms</a></p>

        <h2>What is in the file</h2>
        <ul>
          <li>A dated sequence from the 1820 grant through the 1823 repudiation.</li>
          <li>
            The 23 October 1822 loan terms as reconstructed by Damien Clavel: nominal amount,
            bond count, discount, instalments, and the commissions he marks as approximate.
          </li>
          <li>
            The four ships he names, and an explicit list of passenger and death figures this
            file will not adopt.
          </li>
          <li>
            His correction on Thomas Strangeways: often called MacGregor’s alias, identified in
            that paper as a former officer commissioned to write the guide.
          </li>
          <li>A short set of reading-group questions and the citations to open next.</li>
        </ul>
        <p>
          The file marks which claims come from Clavel’s published reconstruction and which
          newspaper or shelfmark he cites, so you can follow each one to the shelf yourself.
        </p>

        <h2>Beyond the file</h2>
        <ul>
          <li>The essay. It stays free and does not change if you pay.</li>
          <li>
            One agreed death toll. The file names the competing figures rather than picking one.
          </li>
          <li>A subscription, an account, or a newsletter. None comes with it.</li>
        </ul>

        <p id="refunds">
          Refunds: 14 days, via the <Link href="/support">support form</Link>, if the file is
          not the dossier described on this page or the download fails after a successful
          charge. The <Link href="/terms">terms</Link> are the whole policy.{" "}
          <Link href="/privacy">Privacy</Link> names Stripe and the support store.
        </p>
      </div>
    </article>
  );
}
