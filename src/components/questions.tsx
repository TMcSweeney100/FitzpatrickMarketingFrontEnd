import type { Pending } from "@/content/types";
import { WaitingOnFinn } from "./waiting-on-finn";

export type Question = { question: string; answer: string | Pending };

/** "Common questions" on Get Online and Marketing. Answers are always visible. Mock-up: .ask */
export function Questions({ items }: { items: Question[] }) {
  return (
    <section className="py-section">
      <div className="shell">
        <h2 className="mb-12 max-md:mb-8">Common questions</h2>
        {items.map(({ question, answer }) => (
          <div key={question} className="grid grid-cols-[5fr_7fr] gap-x-14 gap-y-3 border-t border-line py-7 max-md:grid-cols-1 max-md:py-6">
            <h3>{question}</h3>
            {typeof answer === "string" ? (
              <p className="max-w-[60ch] text-mute">{answer}</p>
            ) : (
              <WaitingOnFinn item={answer} className="max-w-[60ch] text-mute" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
