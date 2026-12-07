---
name: attack-surface-mapping
disable-model-invocation: true
description: >-
  Builds an inventory of an organization's own or explicitly authorized
  internet-facing assets: domains and DNS, certificate transparency names,
  exposed services, cloud addresses and storage, each with an owner and a
  priority. Use when mapping the external attack surface, finding forgotten
  or shadow assets, preparing scope for a penetration test, or setting up
  recurring exposure monitoring.
---

# Attack Surface Mapping

Find everything the organization exposes to the internet, prove who owns each
item, and rank what to fix first. The method is inventory, not intrusion:
discovery and identification only, on assets the organization owns or has
written permission to assess.

**Authorization gate.** Before running any discovery, ask for (1) a written
scope listing the organization's root domains, address ranges and cloud
accounts, signed by someone with authority over them, (2) rules of engagement
covering passive versus active techniques, rate limits and time windows, and
(3) a named contact for questions and for stopping the work. If any is missing,
stop and ask. Mapping another organization's assets without its written
permission is out of scope for this skill, whatever the stated reason.

## When to use

- Building or refreshing the external asset inventory for the user's own organization or a client that authorized it.
- Looking for forgotten hosts, shadow IT, stale DNS records and unmanaged cloud resources.
- Preparing an accurate scope list for `web-pentest-authorized` or `red-team-engagement-planning`.
- Setting up recurring discovery with change alerts.
- Due diligence on an acquired company's assets, once that company has authorized it in writing.

## When not to use

- No written scope, RoE or named contact: stop and get them.
- The target is a competitor, a prospect or any third party without permission: decline.
- Reviewing cloud configuration from the inside (IAM, policies, encryption): use `cloud-security-posture`.
- Testing the weaknesses you find: use `web-pentest-authorized` under its own authorization.
- DNS and certificate setup or debugging: use `dns-tls`.
- Dependency and build-pipeline exposure: use `supply-chain-security`.

## Workflow

1. **Pass the authorization gate.** Record the scope document, RoE and contact at the top of the inventory file. Note which techniques are allowed: passive sources only, or active resolution and scanning with a stated rate and window.

   **Check:** You can list the root domains, ranges and accounts in scope and who signed for them. If not, stop.

2. **Seed from authoritative internal sources first.** Registrar accounts, DNS zones, cloud accounts, the IP address plan, the certificate inventory and the CMDB. These are facts; external discovery is then a search for what they miss.

   ```bash
   # Google Cloud: external addresses and DNS records
   gcloud compute addresses list --project PROJECT --filter="addressType=EXTERNAL"
   gcloud dns record-sets list --zone=ZONE --project PROJECT
   # AWS: run per account and per region
   aws ec2 describe-addresses --query "Addresses[].PublicIp" --output text
   aws route53 list-hosted-zones
   aws route53 list-resource-record-sets --hosted-zone-id ZONE_ID
   # Azure
   az network public-ip list --query "[].{name:name, ip:ipAddress}" -o table
   az network dns zone list -o table
   ```

   **Check:** Every in-scope cloud account, region and DNS zone was queried, and the list of accounts was confirmed with the contact.

3. **Discover names passively.** Query certificate transparency logs and passive DNS sources for the in-scope root domains. These read public datasets and send nothing to the targets.

   ```bash
   curl -s "https://crt.sh/?q=%25.example.com&output=json" | jq -r '.[].name_value' | sort -u > ct-names.txt
   subfinder -d example.com -all -silent -o subfinder.txt
   amass enum -passive -d example.com -o amass.txt     # flags differ between major versions: check amass enum -h
   ```

   PowerShell form of the first line: `Invoke-RestMethod "https://crt.sh/?q=%25.example.com&output=json" | ForEach-Object name_value | Sort-Object -Unique`.

   **Check:** Names from every source are merged, deduplicated and tagged with the source and date that found them.

4. **Resolve and classify ownership.** Resolve each name, then place every result in one of the ownership classes below. Passive discovery returns lookalike domains, vendors' hosts and expired records; none of those may be scanned.

   ```bash
   dnsx -l all-names.txt -a -aaaa -cname -resp -o resolved.txt
   ```

   **Check:** Every asset has an ownership class with the evidence for it. Only "confirmed owned" and "third party with consent" proceed to step 5.

5. **Identify exposed services on confirmed assets.** Only if the RoE allows active scanning, at the agreed rate and window, and after reading the hosting provider's testing policy.

   ```bash
   nmap -sV --top-ports 1000 --max-rate 100 -iL confirmed-ips.txt -oA scans/external-YYYY-MM-DD
   httpx -l confirmed-hosts.txt -status-code -title -tech-detect -o web.txt   # ProjectDiscovery httpx, not the Python client
   ```

   Stop at identification. Do not try credentials, exploit anything or push forms; what looks weak is recorded and handed to the owner or to an authorized test.

   **Check:** Scan input files contain confirmed assets only, and the scan log shows the rate and window from the RoE.

6. **Flag exposures.** Review each asset against the exposure classes in the reference table: management and database ports, forgotten environments, expired certificates, records that point at resources the organization no longer controls, publicly listable storage, and end-of-life software. Use the browser agent to capture a screenshot of an owned web asset as evidence when useful.

   **Check:** Each flagged exposure cites the observation that supports it (port and banner, DNS answer, certificate date), not a guess.

7. **Prioritize.** Assign a tier using the priority table. Raise priority for services with vulnerabilities in the CISA Known Exploited Vulnerabilities catalog and use EPSS as a likelihood signal; lower it only for a documented compensating control.

   **Check:** Every P1 item has an owner and was reported to the contact the same day.

8. **Record the inventory and assign owners.** One record per asset with the fields below, kept in version control as CSV or JSON so runs can be compared. An asset with no owner is itself a finding; escalate it to the contact.

   **Check:** No record has an empty owner, ownership class or priority.

9. **Make it recurring.** Schedule the passive steps and the internal inventory export, compare against the previous run, and alert on new names, new open ports and new certificates. Report the changes, not the whole list.

   **Check:** A second run produces a readable difference, and someone is named to receive it.

## Reference

### Ownership classes

| Class | Evidence | Active scanning |
| :--- | :--- | :--- |
| Confirmed owned | In the organization's registrar, DNS zone, cloud account or address allocation | Yes, within the RoE |
| Third party operated for us | SaaS, CDN or hosting provider serving the organization's name | Only with the provider's written consent or published policy |
| Not ours | Lookalike domain, former asset, another tenant on a shared address | Never; report lookalikes to the contact |
| Unknown | Cannot yet be attributed | No; resolve ownership first |

### Exposure classes to look for

| Exposure | How it is identified | Why it matters |
| :--- | :--- | :--- |
| Management interfaces (SSH, RDP, admin consoles) | Open port and service banner | Direct target for credential attacks |
| Databases, caches, message brokers | Open port and service banner | Often weakly authenticated by default |
| Development, staging and test hosts | Names such as dev, staging, test, old | Weaker controls, real data copies |
| Stale DNS record pointing at a released resource | CNAME or A record whose target no longer belongs to the organization | Someone else can claim the target and serve content under your name |
| Publicly listable storage | Provider inventory shows public access | Data exposure |
| Expired or soon-to-expire certificates | Certificate dates | Outage and interception risk |
| End-of-life software | Version in banner compared with the vendor lifecycle page | No security fixes |
| Asset missing from the internal inventory | Found externally, absent from step 2 | Nobody is patching or monitoring it |

### Priority tiers

| Tier | Typical items | Target |
| :--- | :--- | :--- |
| P1 | Internet-exposed management or database service; stale record pointing at an uncontrolled resource; software with a known-exploited vulnerability; public storage holding non-public data | Report the same day; fix in days |
| P2 | Exposed development or staging environment; end-of-life software; ownerless asset serving content | Fix within the agreed remediation window |
| P3 | Version disclosure, default pages, certificates nearing expiry | Backlog with a date |
| Track | Intended public services that are owned, patched and monitored | Re-check each run |

### Asset record fields

Name, type, addresses, provider and account, environment, owner, ownership class and evidence, discovery source, first seen, last seen, exposed services, data classification, exposures, priority, ticket.

### Working notes

Shodan and Censys, queried for the organization's own ranges, add internet-wide scan data without touching the targets. Only step 5 sends traffic to targets beyond DNS queries. Delegate one root domain per subagent for the passive and resolution stages, and have each return a JSON list of `{name, source, addresses, cname}` to merge.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Scan whatever discovery returned | Classify ownership first | Lookalike and vendor hosts are not the organization's to scan |
| Map a company that has not authorized it | Decline, or obtain written scope | Reconnaissance of others is preparation for attack |
| Start with external tools | Seed from registrar, DNS and cloud accounts | The gap between inside and outside is the shadow IT |
| Full-port, full-speed scans in business hours | Agreed rate, port set and window | Scans degrade fragile services and trigger incident response |
| "Confirm" a weakness by logging in or exploiting | Record the observation and hand it to the owner | Identification is in scope; intrusion is not |
| Leave assets without an owner | Escalate ownerless assets as findings | Unowned assets are never patched |

## Verification checklist

- [ ] Written scope, RoE and a named contact are recorded in the inventory.
- [ ] Internal authoritative sources were exported for every in-scope account, region and zone.
- [ ] Every discovered asset has an ownership class with evidence.
- [ ] Active scanning touched only confirmed or consented assets, within the agreed rate and window.
- [ ] No credentials were tried and nothing was exploited.
- [ ] Each exposure cites its supporting observation and has a priority tier.
- [ ] P1 items were reported to the contact the same day.
- [ ] Every record has an owner; ownerless assets were escalated.
- [ ] The inventory is in version control and a recurring comparison is scheduled.

## Related

- Knowledge: `dns-tls`, `cloud-security-posture`, `cloud-networking`, `gcp-iam`, `aws-essentials`, `azure-essentials`, `web-pentest-authorized`, `red-team-engagement-planning`, `pentest-reporting`.
- Workflows: `/threat-modeling`, `/security-scan`.
- Agents: `security-guard`, `cloud-devops-engineer` (cloud inventory exports).
