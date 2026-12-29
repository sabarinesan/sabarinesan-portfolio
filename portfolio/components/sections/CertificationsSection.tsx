import { CERTIFICATIONS, SITE_CONFIG } from "@/data/portfolio";
import { Container } from "@/components/layout/Container";
import { CertificationCarousel } from "@/components/ui/CertificationCarousel";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-y border-border-subtle bg-surface-subtle py-16 sm:py-24"
    >
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-lava-600">
            {"// CERTIFICATIONS"}
          </p>
          <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
            Verified Credentials
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Industry certifications validating production Databricks lakehouse
            and Azure data engineering expertise.
          </p>
        </div>

        <CertificationCarousel
          certifications={CERTIFICATIONS}
          recipientName={SITE_CONFIG.name}
        />
      </Container>
    </section>
  );
}
