"use client";

const resources = [
  {
    icon: "⚖️",
    title: "Attorney or probate lawyer",
    when: "The estate involves real property, debts, contested assets, or there's no will.",
    description:
      "A probate attorney can help navigate court filings, executor responsibilities, and disputes between heirs.",
  },
  {
    icon: "📊",
    title: "Accountant or tax advisor",
    when: "You need to file a final tax return, deal with estate taxes, or sort out complex finances.",
    description:
      "The deceased may need a final tax return filed, and the estate itself may owe taxes depending on its size.",
  },
  {
    icon: "🕊️",
    title: "Funeral director",
    when: "You need help with arrangements, body transport, or don't know where to start.",
    description:
      "Funeral homes are required to provide itemized pricing. You don't have to accept a package deal.",
  },
  {
    icon: "💙",
    title: "Grief counselor or therapist",
    when: "You're struggling to function, feeling overwhelmed beyond the practical tasks, or need someone to talk to.",
    description:
      "Grief affects everyone differently. There's no timeline and no wrong way to feel. Professional support can help.",
  },
];

export default function HelpScreen() {
  return (
    <div className="pb-24 px-5 pt-8 max-w-lg mx-auto">
      <h1 className="font-serif text-2xl text-lucy-warmblack mb-2">
        When to get help
      </h1>
      <p className="text-lucy-slate mb-6 leading-relaxed">
        Lucy helps you manage the practical aftermath, but some situations need
        a professional. That&rsquo;s not a failure — it&rsquo;s the smart move.
      </p>

      <div className="space-y-3">
        {resources.map((r) => (
          <div key={r.title} className="card">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{r.icon}</span>
              <div>
                <h3 className="text-lucy-warmblack font-medium">{r.title}</h3>
                <div className="bg-lucy-amberLight/50 rounded-lg px-3 py-1.5 mt-2 mb-2 inline-block">
                  <p className="text-lucy-charcoal text-xs font-medium">
                    When: {r.when}
                  </p>
                </div>
                <p className="text-lucy-slate text-sm leading-relaxed">
                  {r.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Crisis support */}
      <div className="mt-8 bg-lucy-roseLight/30 rounded-2xl p-5 border border-lucy-rose/20">
        <h3 className="text-lucy-warmblack font-medium mb-2">
          If you&rsquo;re in crisis
        </h3>
        <p className="text-lucy-slate text-sm leading-relaxed mb-3">
          Grief can be overwhelming. If you or someone you know is struggling,
          help is available.
        </p>
        <p className="text-lucy-charcoal text-sm font-medium">
          988 Suicide &amp; Crisis Lifeline: call or text{" "}
          <span className="text-lucy-warmblack">988</span>
        </p>
        <p className="text-lucy-charcoal text-sm font-medium mt-1">
          Crisis Text Line: text{" "}
          <span className="text-lucy-warmblack">HOME</span> to{" "}
          <span className="text-lucy-warmblack">741741</span>
        </p>
      </div>
    </div>
  );
}
