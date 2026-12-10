import type { Metadata } from "next";
import { ZoomImage } from "@/components/shared/ZoomImage";
import { Breadcrumb, CaseHero, ProjectEnd } from "@/components/case/CaseHero";
import { CaseColumns, CaseSection, Eyebrow, TechnicalNotes } from "@/components/case/sections";

export const metadata: Metadata = {
  title: "GIL-NAS",
  description:
    "GIL-NAS: Christopher Gil Icaza's Raspberry Pi 5 home server, with mirrored storage, Docker services, Grafana monitoring, WireGuard access, and dual telemetry displays.",
};

const KLEMENTS_URL =
  "https://the-diy-life.com/building-a-4-bay-3-5-nas-with-a-raspberry-pi-5-and-3d-printed-enclosure/";

/* Key metrics: punchy numbers for employers. Tone: gold = headline numbers,
   accent = tech terms. Service names verified against the project copy
   (Sonarr, Radarr, qBittorrent, and supporting services). */
const METRICS: { value: string; label: string; tone: string }[] = [
  { value: "4 x 3 TB", label: "WD Red drives across four bays · 12 TB raw", tone: "text-gold" },
  { value: "RAID 1", label: "Mirrored documents volume · raid1_important", tone: "text-gold" },
  { value: "2 LCDs", label: "Top-mounted telemetry: load, temperatures, capacity", tone: "text-accent" },
  {
    value: "Sonarr · Radarr · qBittorrent",
    label: "Containerized media stack + WireGuard VPN + Pi-hole DNS",
    tone: "text-accent",
  },
];

type GalleryCard = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  ariaLabel: string;
  imgClassName: string;
};

function GalleryFigure({ card, className = "" }: { card: GalleryCard; className?: string }) {
  return (
    <figure className={`flex min-w-0 flex-col ${className}`}>
      <ZoomImage
        src={card.src}
        alt={card.alt}
        width={card.width}
        height={card.height}
        imgClassName={card.imgClassName}
        buttonClassName="flex min-h-0 flex-1 flex-col cursor-zoom-in overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4"
        ariaLabel={card.ariaLabel}
      />
      <figcaption className="mt-2.5 text-sm leading-[1.65] text-muted">{card.caption}</figcaption>
    </figure>
  );
}

export default function GilNasPage() {
  return (
    <>
      <Breadcrumb />
      <CaseHero
        eyebrow="Home lab / Systems & hardware"
        title="GIL-NAS"
        subtitle={
          <>
            SSD boot. Documents on RAID 1.
            <br />
            Media pooled. Access over WireGuard.
          </>
        }
        intro="A four-bay Raspberry Pi 5 NAS bringing together mirrored and pooled storage, a containerized service stack, WireGuard remote access with Pi-hole DNS, and Grafana observability in a custom 3D-printed enclosure."
        actions={
          <>
            <a
              href="#build"
              className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
            >
              Explore the build <span aria-hidden="true">↓</span>
            </a>
            <a href="#monitoring" className="py-3 text-sm font-semibold hover:text-accent">
              See the monitoring <span className="ml-3" aria-hidden="true">↘</span>
            </a>
          </>
        }
        meta={{
          pairs: [
            {
              label: "My contribution",
              value: "Systems integration: storage layout, services, telemetry & remote access",
            },
            { label: "Type", value: "Personal home lab" },
            { label: "Compute", value: "Raspberry Pi 5" },
            { label: "Storage", value: "4 x 3 TB WD Red drives" },
          ],
          tags: ["Linux", "OpenMediaVault", "Docker", "Grafana", "WireGuard", "Pi-hole"],
          sourceNote: (
            <>
              Based on{" "}
              <a
                href={KLEMENTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-3"
              >
                Michael Klements&apos; four-bay NAS design
              </a>
              , with my own storage, services, and telemetry additions.
            </>
          ),
        }}
      />

      {/* Key metrics */}
      <div
        aria-label="Key metrics"
        className="grid grid-cols-1 gap-px overflow-hidden rounded-[5px] border border-line bg-line min-[381px]:grid-cols-2 min-[761px]:grid-cols-4"
      >
        {METRICS.map((stat) => (
          <div key={stat.value} className="bg-surface px-6 py-5">
            <strong
              className={`block font-title text-[27px] font-semibold leading-[1.1] tracking-[-0.045em] ${stat.tone}`}
            >
              {stat.value}
            </strong>
            <span className="mt-1.5 block text-[15px] leading-[1.5] text-muted">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Build showcase */}
      <section
        id="build"
        aria-labelledby="build-title"
        className="mt-7 grid scroll-mt-6 grid-cols-1 overflow-hidden rounded-[5px] border border-line bg-charcoal min-[761px]:grid-cols-[1fr_1.2fr]"
      >
        <figure className="flex min-w-0 flex-col">
          <ZoomImage
            src="/assets/project-gil-nas.png"
            alt="GIL-NAS red and black four-bay enclosure, with dual top-mounted LCDs displaying system and storage telemetry"
            width={1816}
            height={2561}
            imgClassName="h-auto w-full"
            buttonClassName="flex min-h-0 flex-1 flex-col cursor-zoom-in overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4"
            ariaLabel="Zoom in: GIL-NAS build photo"
          />
          <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
            Four drive bays, two telemetry displays, one desktop unit.
          </figcaption>
        </figure>
        <div className="flex flex-col justify-center p-8 max-[1050px]:p-6 max-[760px]:p-[26px]">
          <Eyebrow className="text-sm text-accent">Hardware meets software</Eyebrow>
          <h2 id="build-title" className="my-[18px] text-[30px] leading-[1.2] tracking-[-0.04em]">
            From SATA HAT to Grafana,
            <br />
            one integrated box.
          </h2>
          <p className="text-base leading-[1.75]">
            I extended the baseline build with SSD boot storage, dual LCD telemetry, quieter cooling, a containerized
            service stack, and remote observability.
          </p>
          <ul className="grid list-disc gap-2.5 pt-5 pl-4 text-[15px] leading-[1.7] marker:text-accent">
            <li>ROCK Pi Penta SATA HAT for the four-drive setup</li>
            <li>M.2 SSD boot drive connected over USB</li>
            <li>Dual LCDs for load, temperatures, and capacity</li>
            <li>Noctua exhaust fan and custom display housings</li>
          </ul>
        </div>
      </section>

      <CaseSection id="overview" eyebrow="01 / Overview" title="Storage, services, and access: one box." titleId="overview-title">
        <CaseColumns
          columns={[
            {
              title: "The goal",
              body: "Keep important documents safe, grow a larger media library, and run self-hosted services on one compact system that is easy to check locally and reach remotely.",
            },
            {
              title: "My contribution",
              body: "I configured the storage layout and Docker stack, added SSD boot and dual LCD telemetry, and integrated Grafana monitoring with WireGuard and Pi-hole for remote use.",
            },
            {
              title: "The result",
              body: (
                <>
                  Separate storage priorities, hardware health visible at a glance, and an encrypted{" "}
                  <span className="text-accent">WireGuard</span> route back to internal services from enrolled
                  devices.
                </>
              ),
            },
          ]}
        />
      </CaseSection>

      {/* Build gallery */}
      <CaseSection id="assembly" eyebrow="02 / Inside the build" title="From printed parts to a working server." titleId="assembly-title">
        <div className="grid grid-cols-1 gap-6">
          <GalleryFigure
            card={{
              src: "/assets/gil-nas-enclosure-build.webp",
              alt: "Finished black and red four-bay GIL-NAS enclosure beside the exposed red drive cage during assembly",
              width: 2000,
              height: 901,
              caption: "The exposed drive cage beside the finished front enclosure during fit checks.",
              ariaLabel: "Zoom in: GIL-NAS enclosure build photo",
              imgClassName: "h-[360px] w-full object-cover max-[760px]:h-[300px] max-[380px]:h-[230px]",
            }}
          />
        </div>
        <div className="mt-4 grid grid-cols-1 items-stretch gap-[13px] min-[761px]:grid-cols-[1fr_1.35fr] min-[761px]:gap-4">
          <GalleryFigure
            className="min-h-0"
            card={{
              src: "/assets/gil-nas-drive-cage-interior.webp",
              alt: "Interior view of the four-bay drive cage, SATA connectors, wiring, and controller board",
              width: 1081,
              height: 2400,
              caption: "Drive connectors and SATA wiring routed behind the removable four-bay cage.",
              ariaLabel: "Zoom in: internal drive cage photo",
              imgClassName: "min-h-[340px] w-full flex-1 object-cover max-[760px]:min-h-[340px]",
            }}
          />
          <div className="grid gap-3">
            {(
              [
                {
                  src: "/assets/gil-nas-penta-sata-stack.webp",
                  alt: "Close-up of the Raspberry Pi 5 and stacked ROCK Pi Penta SATA HAT with power and data cables connected",
                  width: 2000,
                  height: 901,
                  caption: "Raspberry Pi 5 and ROCK Pi Penta SATA HAT during bench assembly.",
                  ariaLabel: "Zoom in: Raspberry Pi and SATA HAT close-up",
                },
                {
                  src: "/assets/gil-nas-sata-hat-install.webp",
                  alt: "ROCK Pi Penta SATA HAT mounted inside the black enclosure with the drive cage behind it",
                  width: 2000,
                  height: 901,
                  caption: "The SATA controller mounted inside the enclosure before final drive and display wiring.",
                  ariaLabel: "Zoom in: SATA HAT enclosure installation photo",
                },
                {
                  src: "/assets/gil-nas-telemetry-display.webp",
                  alt: "Small blue telemetry display reporting the NAS network address, RAM utilization, and boot-drive usage",
                  width: 2000,
                  height: 1180,
                  caption: "Telemetry display prototype reporting network address, RAM use, and boot-drive capacity.",
                  ariaLabel: "Zoom in: telemetry display prototype photo",
                },
              ] as const
            ).map((card) => (
              <GalleryFigure
                key={card.src}
                card={{ ...card, imgClassName: "min-h-[220px] w-full flex-1 object-cover" }}
              />
            ))}
          </div>
        </div>
      </CaseSection>

      <CaseSection id="storage" eyebrow="03 / Storage decisions" title="Redundancy for documents. Capacity for media." titleId="storage-title">
        <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
          <article className="rounded-[4px] border border-line bg-surface p-[23px] min-[761px]:p-[26px]">
            <Eyebrow className="mb-4 text-sm text-accent">Documents / Redundancy</Eyebrow>
            <h3 className="mb-3.5 text-[23px] tracking-[-0.03em]">Mirrored important files.</h3>
            <p className="text-[15px] leading-[1.8] text-muted">
              Two 3 TB WD Red drives form a <span className="text-accent">RAID 1</span> volume, availability first:
              if one drive fails, the data stays online.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-[15px] text-muted">2 x 3 TB · RAID 1 · raid1_important</p>
          </article>
          <article className="rounded-[4px] border border-line bg-surface p-[23px] min-[761px]:p-[26px]">
            <Eyebrow className="mb-4 text-sm text-accent">Media / Capacity</Eyebrow>
            <h3 className="mb-3.5 text-[23px] tracking-[-0.03em]">More room for replaceable data.</h3>
            <p className="text-[15px] leading-[1.8] text-muted">
              The other two drives form a larger media pool, usable capacity instead of disk redundancy, where
              content can be replaced.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-[15px] text-muted">2 x 3 TB · Pooled storage · mass_media</p>
          </article>
        </div>
        <p className="mt-5 max-w-[880px] text-[18px] leading-[1.8] text-muted">
          <strong className="font-medium text-crimson">Mirroring is not a backup.</strong> The RAID 1 volume improves
          availability; important files still need a separate backup.
        </p>
        <TechnicalNotes summary="Services, remote access & DNS filtering">
          <p>
            <strong>Storage and services:</strong> OpenMediaVault manages filesystems, shares, and administration on
            64-bit Raspberry Pi OS. Docker isolates the media stack: Sonarr, Radarr, and qBittorrent, plus supporting
            containers.
          </p>
          <p>
            <strong>Access away from home:</strong> Enrolled devices connect through a self-managed WireGuard VPN, an
            encrypted route to the NAS and internal services that keeps those services off the public internet.
          </p>
          <p>
            <strong>DNS filtering:</strong> VPN clients use the home Pi-hole instance, so network-level ad and tracker
            filtering follows devices even when they are away from home.
          </p>
        </TechnicalNotes>
      </CaseSection>

      {/* Monitoring */}
      <CaseSection id="monitoring" eyebrow="04 / Observability" title="Health for the whole box, at a glance." titleId="monitoring-title">
        <div className="grid grid-cols-1 overflow-hidden rounded-[5px] border border-line bg-charcoal min-[761px]:grid-cols-[1.65fr_1fr]">
          <figure className="flex min-w-0 flex-col">
            <ZoomImage
              src="/assets/project-gil-nas-grafana.png"
              alt="Grafana Pi 5 Metrics dashboard with CPU, RAM, boot SSD, mirrored storage, pooled storage, and network telemetry"
              width={2090}
              height={1342}
              imgClassName="h-auto w-full"
              buttonClassName="flex min-h-0 flex-1 flex-col cursor-zoom-in overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4"
              ariaLabel="Zoom in: GIL-NAS Grafana dashboard"
            />
            <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
              Grafana · Compute, storage, thermals, and network activity.
            </figcaption>
          </figure>
          <div className="flex flex-col justify-center p-8 max-[1050px]:p-6 max-[760px]:p-[26px]">
            <Eyebrow className="text-sm text-accent">On the desk or over the network</Eyebrow>
            <h3 className="my-[18px] text-xl font-semibold tracking-[-0.04em]">LCDs on top. Grafana in the browser.</h3>
            <p className="text-base leading-[1.75]">
              The top-mounted LCDs show immediate system status. A custom Grafana dashboard provides the broader
              remote view: utilization, drive capacity, temperatures, and network activity.
            </p>
            <ul className="grid list-disc gap-2.5 pt-5 pl-4 text-[15px] leading-[1.7] marker:text-accent">
              <li>CPU load, clock speed, temperature, and RAM</li>
              <li>SSD and hard-drive usage, throughput, and thermals</li>
              <li>Ethernet and wireless traffic</li>
            </ul>
          </div>
        </div>
      </CaseSection>

      <CaseSection id="gateway" eyebrow="05 / Private gateway" title="One box, a private namespace for the whole lab." titleId="gateway-title">
        <p className="max-w-[880px] text-[18px] leading-[1.8] text-muted">
          Since buying my own domain, GIL-NAS grew from a NAS into a centralized private infrastructure gateway:
          WireGuard connectivity, split DNS under a private namespace, and hostname-based HTTPS ingress for
          applications spread across separate physical networks, with no public-facing application endpoints.
        </p>
        <CaseColumns
          className="mt-[26px]"
          columns={[
            {
              title: "VPN & split tunneling",
              body: "PiVPN and WireGuard connect remote clients and infrastructure nodes across physically separate networks. Split tunneling keeps ordinary internet traffic on the client's normal connection while only private infrastructure traffic rides WireGuard; the same tunnel carries proxied traffic to the remote GPU node.",
            },
            {
              title: "Split DNS & discovery",
              body: "Pi-hole serves a private namespace beneath my domain, and Windows clients use NRPT rules to send only that namespace to Pi-hole while public resolution stays untouched. A local-only namespace setting stopped unresolved internal queries from leaking to public DNS, and a search suffix enables short-hostname SSH.",
            },
            {
              title: "Centralized HTTPS ingress",
              body: "I reused OpenMediaVault's existing NGINX as the gateway: hostname virtual hosts, TLS termination, HTTP-to-HTTPS redirection, VPN-scoped access restrictions, forwarded client metadata, WebSocket upgrades, and per-app buffering for long AI requests, validated before every reload.",
            },
          ]}
        />
        <div className="mt-[26px] overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-[15px] max-[760px]:min-w-[460px]">
            <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">
              Gateway troubleshooting · issue, diagnosis, outcome
            </caption>
            <thead>
              <tr>
                {["Issue", "Diagnosis", "Outcome"].map((head) => (
                  <th
                    key={head}
                    className="px-2.5 pb-[9px] text-left text-xs font-semibold tracking-[0.1em] text-muted uppercase"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Internal DNS returned a public forwarding response",
                  "Unresolved internal record types were forwarded upstream.",
                  "Internal namespace made local-only; clean private resolution verified.",
                ],
                [
                  "A second Windows client hit a public parking page",
                  "The DNS suffix alone did not pick the internal resolver.",
                  "Added a client-specific NRPT rule.",
                ],
                [
                  "A custom hostname reached the NAS management UI",
                  "NGINX's default virtual host answered unmatched hostnames.",
                  "Aligned DNS names with the reverse proxy virtual hosts.",
                ],
                [
                  "AI agent API and WebSocket returned 403",
                  "App host/origin validation did not match the proxied hostname.",
                  "Configured app trust settings without removing authentication.",
                ],
                [
                  "Observability dashboard unreachable remotely",
                  "Container environment restricted it to a loopback listener.",
                  "Corrected the dashboard binding, keeping local destinations.",
                ],
              ].map(([issue, diagnosis, outcome]) => (
                <tr key={issue}>
                  <td className="border-t border-line px-2.5 py-3 align-top font-medium text-ink">{issue}</td>
                  <td className="border-t border-line px-2.5 py-3 align-top text-muted">{diagnosis}</td>
                  <td className="border-t border-line px-2.5 py-3 align-top text-muted">{outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CaseSection>

      <CaseSection id="integration" eyebrow="06 / Integration & results" title="Services, agents, and one access layer." titleId="integration-title">
        <CaseColumns
          columns={[
            {
              title: "Services behind the gateway",
              body: "OpenMediaVault, Pi-hole, Grafana, Jellyfin, Sonarr, Radarr, Prowlarr and qBittorrent each answer on a private hostname over HTTPS. The vLLM model endpoint URL on the GPU node is reachable through the gateway the same way, and the KVWatch dashboard works off internal URLs like kvwatch.internal.gilcx.ca. Not every endpoint was individually audited, and the public write-up intentionally omits other live addresses.",
            },
            {
              title: "AI node over WireGuard",
              body: "DeepSeek Harness integrates through the proxy with WebSocket support and session-appropriate timeouts; a 403 and failed WebSocket handshake were fixed by aligning the app's trusted hostname with the proxy deployment rather than weakening auth. KVWatch's localhost-only container bind was corrected so the dashboard answers on its device hostname, without restarting the inference workload.",
            },
            {
              title: "Results",
              body: "A unified private namespace across separate networks, verified private DNS and short-hostname SSH, the NAS web server reused as centralized HTTPS ingress, remote AI and observability with zero public endpoints, and a repeatable onboarding pattern: DNS record, virtual host, app settings, validate, test.",
            },
          ]}
        />
        <TechnicalNotes summary="Security posture & scope notes">
          <p>
            Private access by design: authenticated WireGuard peers, centralized HTTPS termination, VPN-scoped gateway
            access, and retained application authentication and hostname validation. The design requires no additional
            public port forwarding, but gateway restrictions do not protect direct backend connections: backend
            listener scope, host firewall policy and application authentication remain independent controls, and
            private DNS names are not themselves a security boundary.
          </p>
          <p>
            Open items: WebSocket verification across proxied apps (including Jellyfin), the dedicated KVWatch HTTPS
            endpoint, backend firewall review, certificate renewal monitoring, an internal service landing page, and
            backup coverage for VPN, DNS and proxy configuration.
          </p>
        </TechnicalNotes>
      </CaseSection>

      <CaseSection id="credits" eyebrow="07 / Build credits" title="Built on a published foundation." titleId="foundation-title">
        <p className="max-w-[880px] text-[18px] leading-[1.8] text-muted">
          The enclosure itself isn&apos;t mine: the case and the basic four-bay assembly follow Michael Klements&apos;
          build for The DIY Life. What I added on top of that is the rest of the story, the storage layout, the
          software stack, the cooling, the printed display housings and the monitoring panels described above.
        </p>
        <a
          href={KLEMENTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[18px] inline-flex items-center py-3 text-sm font-semibold text-accent hover:text-crimson"
        >
          Read Michael Klements&apos; original build guide <span className="ml-3" aria-hidden="true">↗</span>
        </a>
        <TechnicalNotes summary="Enclosure, fabrication & hardware details">
          <p>
            The enclosure was printed on a Bambu Lab P1S with AMS in red and black PLA. Custom top-mounted display
            housings carry the two LCDs into the finished unit, and a Noctua 12 V exhaust fan actively cools the Pi
            and hard drives.
          </p>
          <p>
            The ROCK Pi Penta SATA HAT connects the four WD Red drives. An M.2 SSD in a USB enclosure handles boot
            storage, while the LCDs report the IP address, CPU and RAM load, CPU and SSD temperatures, and storage
            utilization.
          </p>
        </TechnicalNotes>
      </CaseSection>

      <ProjectEnd next={{ href: "/projects/arrow-dynamix", label: "Explore next / Game development", title: "Arrow Dynamix" }} />
    </>
  );
}