import { Mail, Phone, MapPin, Award, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Header */}
        <header className="mb-12 border-b border-border pb-8">
          <h1 className="mb-3 text-5xl font-bold tracking-tight text-foreground">Flora Wang</h1>
          <p className="mb-6 text-xl text-muted-foreground">Staff Product Manager | AI, Platforms & Personalization</p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Bentonville, AR</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>949-690-6056</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>flora.wang@walmart.com</span>
            </div>
          </div>
        </header>

        {/* Skills Section */}
        <section className="mb-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Core Competencies
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              "GenAI Product Strategy",
              "Product Vision & Roadmapping",
              "Analytics & Data Platforms",
              "Personalization",
              "eCommerce",
              "Cross-Functional Leadership",
              "SDLC (Agile/Scrum)",
              "Customer Experience",
              "Data-Driven Decision Making",
            ].map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm">
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-12">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Professional Experience
          </h2>

          {/* Walmart - GenAI Role */}
          <div className="mb-10">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-foreground">Walmart</h3>
                <p className="text-lg font-medium text-foreground">Staff Product Manager, Product Technology</p>
                <p className="text-sm text-muted-foreground">GenAI Product: FirstDraft</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>2020 – Present</span>
              </div>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              FirstDraft is Walmart's GenAI-powered content creation platform that unifies research and writing into one
              workspace, with real-time insight access and on-brand content generation.
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="mb-3 font-semibold text-foreground">Product Features & Delivery</h4>
                <ul className="space-y-2 text-sm leading-relaxed text-foreground">
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Delivered the FirstDraft MVP, launching seven on-brand templates (Briefing Document, WINs/Email,
                      Speech, Press Release, Social Post, Blog, Media Pitch) plus Highlight-to-Edit and Claims
                      Integration for ESG-approved statements
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Led FirstDraft's transformation from a template-based generator to an agentic chat assistant
                      integrated with InsightsLab, offering unified research + content creation
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Shipped large-scale capabilities including Agentic Chat, InsightsLab Integration, Workspace,
                      Editing Toolbar, and the Executive Voice Prototype
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Led the December relaunch following a Q3 no-go decision by addressing blockers in UX, internet
                      search, agent routing, and platform stability
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Defined the Q4 roadmap, making tradeoff calls across differentiation, speed, dependencies, and
                      technical debt
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-foreground">Analytics & Data Enablement</h4>
                <ul className="space-y-2 text-sm leading-relaxed text-foreground">
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Defined the DataHub vision, metrics, and roadmap, establishing unified analytics across all
                      Corporate Affairs products
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Built 0→1 analytics dashboards for InsightsLab and FirstDraft (adoption, usage, AI output quality)
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Leveraged text-to-SQL to self-serve insights, reducing dependency on engineering and speeding
                      decision cycles
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Identified that 50%+ of user drop-off occurs pre-content-generation, influencing roadmap decisions
                      to improve early-stage UX
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-foreground">Product Marketing & Operations</h4>
                <ul className="space-y-2 text-sm leading-relaxed text-foreground">
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Authored release notes, launch announcements, and training materials for every release to drive
                      adoption
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Published ongoing FirstDraft Product Newsletters to inform stakeholders of updates and best
                      practices
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Established post-launch feedback + analytics systems to measure adoption and guide feature
                      optimization
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Walmart - International Role */}
          <div className="mb-10">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-foreground">Walmart</h3>
                <p className="text-lg font-medium text-foreground">Staff Product Manager, Digital Experience</p>
                <p className="text-sm text-muted-foreground">International eCommerce & Personalization</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>2021 – Present</span>
              </div>
            </div>

            <ul className="space-y-2 text-sm leading-relaxed text-foreground">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  Owned product vision and roadmap for international eCommerce using Walmart's Glass and Commerce
                  Platforms, incorporating localization for Canada and Mexico
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>Managed personalization-powered customer-facing features representing 25% of cart share</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  Launched Personalized Badges to drive GMV in Canada and PAC Recommendations (Post-Add-to-Cart),
                  increasing AOV/GMV via targeted personalization
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  Partnered with Data Science to build a GenAI conversational shopping prototype and led a new AI-driven
                  analytics platform initiative, accelerating insight generation 10×
                </span>
              </li>
            </ul>
          </div>

          {/* Walmart - Data Engineering Role */}
          <div className="mb-10">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-foreground">Walmart</h3>
                <p className="text-lg font-medium text-foreground">
                  Staff Product Manager, Data Engineering & Analytics
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>2020 – 2021</span>
              </div>
            </div>

            <ul className="space-y-2 text-sm leading-relaxed text-foreground">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  Managed Unified Customer View (UCV), stitching customer data across store, app, eCommerce, customer
                  service, and social touchpoints into a single identity profile
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  Built with Data Science an eCommerce Total Loss Prevention product for item/order/customer/store-level
                  fraud detection
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>Developed a data portal supporting catalog, discovery, lineage, and governance</span>
              </li>
            </ul>
          </div>

          {/* iHerb */}
          <div className="mb-10">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-foreground">iHerb</h3>
                <p className="text-lg font-medium text-foreground">Product Manager, Shopping Cart</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>2018 – 2020</span>
              </div>
            </div>

            <ul className="space-y-2 text-sm leading-relaxed text-foreground">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  Managed global shopping cart experience across 150+ countries and 13 languages, supporting $2B+ annual
                  transactions
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  Improved cart CTR from 28% → 34% (+21%) and reduced global CS contacts by 30% through improved
                  promotion messaging
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  As Associate PM, owned UGC systems (Reviews, Votes, Q&A), processing 6M+ reviews and 15k new
                  reviews/day with AI moderation integration
                </span>
              </li>
            </ul>
          </div>

          {/* Earlier Roles - Condensed */}
          <div className="space-y-4 border-t border-border pt-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-foreground">World Poker Tour</h3>
                <p className="text-sm text-muted-foreground">Product Owner</p>
              </div>
              <span className="text-sm text-muted-foreground">2016 – 2018</span>
            </div>

            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-foreground">Philips Industries</h3>
                <p className="text-sm text-muted-foreground">Product Manager (Automotive)</p>
              </div>
              <span className="text-sm text-muted-foreground">2012 – 2014</span>
            </div>

            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-foreground">IMI plc</h3>
                <p className="text-sm text-muted-foreground">Project Manager / Management Trainee</p>
              </div>
              <span className="text-sm text-muted-foreground">2004 – 2012</span>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="grid gap-8 md:grid-cols-2">
          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Education</h2>
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-foreground">B.S., Information Systems Management</p>
                <p className="text-sm text-muted-foreground">
                  University of International Business & Economics (China)
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Diploma, Business Administration</p>
                <p className="text-sm text-muted-foreground">University of Leicester (UK)</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Certifications
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">CSPO</p>
                  <p className="text-sm text-muted-foreground">Certified Scrum Product Owner</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">PMP</p>
                  <p className="text-sm text-muted-foreground">Project Management Professional</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">PCSA</p>
                  <p className="text-sm text-muted-foreground">Certified Pega System Architect</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
