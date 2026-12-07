---
name: system-hardening
disable-model-invocation: true
description: >-
  Hardens Linux hosts, Windows hosts and cloud accounts against CIS-style
  baselines: choosing a benchmark and profile, auditing with OpenSCAP, Lynis,
  Windows policy tools and cloud posture scanners, recording deviations,
  detecting drift, and rolling changes out in rings with rollback. Use when
  asked to harden a server or account, audit against CIS, fix baseline
  findings, or stop configuration drift.
---

# System Hardening

Reduce attack surface with a published baseline, applied as code, audited on a
schedule and rolled out without locking anyone out. Audit first, change in
small rings, keep a way back in, and write down every deliberate deviation.

**Approval rule.** Audits are read-only and may run freely on systems the user
owns. Every change to a production host, domain policy or cloud account
(SSH and firewall settings, group policy, organisation policies, IAM) is
proposed with target, effect and rollback, then applied only after the user's
explicit yes. Never change remote-access settings without a second, tested way
into the system.

## When to use

- Hardening a new Linux or Windows image, server fleet or cloud account.
- Auditing against a CIS Benchmark, DISA STIG or vendor security baseline.
- Remediating baseline findings without breaking workloads.
- Detecting and correcting configuration drift.
- Documenting deviations for an auditor.

## When not to use

- Missing patches and CVEs: use `vulnerability-management`.
- Cloud exposure, IAM and organisation-policy findings in depth: use `cloud-security-posture` and `gcp-iam`.
- Container images and Kubernetes pod security: use `container-security` and `kubernetes-gke`.
- Day-to-day Linux troubleshooting: use `linux-admin`.
- Writing the automation itself: use `ansible`, `terraform-iac` or `powershell-scripting`.
- A host that may already be compromised: use `security-incident-response` before changing it.

## Workflow

1. **Choose the baseline and profile.** Pick one published source per platform (CIS Benchmark for the exact OS version, DISA STIG, Microsoft security baselines, CIS Foundations Benchmark for the cloud provider) and a profile: CIS Level 1 for broad use, Level 2 only where the system's sensitivity justifies the operational cost. Record the benchmark name and version.

   **Check:** The implementation plan names the benchmark, version and profile for each system class.

2. **Inventory and classify.** Group systems by role (web, database, domain controller, workstation, build agent) and note what each role legitimately needs: listening ports, services, remote access paths, legacy protocols.

   **Check:** Each group has an owner and a list of required services and ports.

3. **Audit read-only and save the result.** Run the audit commands below and keep the output as the starting point.

   ```bash
   oscap info /usr/share/xml/scap/ssg/content/ssg-ubuntu2204-ds.xml          # lists available profiles
   sudo oscap xccdf eval --profile xccdf_org.ssgproject.content_profile_cis \
     --results results.xml --report report.html /usr/share/xml/scap/ssg/content/ssg-ubuntu2204-ds.xml
   sudo lynis audit system
   prowler aws --list-compliance          # then: prowler aws --compliance <framework>
   ```

   ```powershell
   secedit /export /cfg C:\Temp\secpol.inf
   auditpol /get /category:*
   gpresult /h C:\Temp\gpresult.html
   ```

   **Check:** A dated report exists for each system class with pass, fail and not-applicable counts.

4. **Triage findings.** For each failed control decide: fix now, fix with testing (see the risk table), deviate with reason, or not applicable. Order by risk reduction: remote access, authentication, exposed services and logging first.

   **Check:** Every failed control has a decision. Deviations have a reason, a compensating control and an owner.

5. **Express the baseline as code.** Use configuration management (Ansible roles, DSC, Group Policy or Intune baselines, Terraform and organisation policies), not hand edits. Generate a starting point from the scanner and review it before use:

   ```bash
   oscap xccdf generate fix --fix-type ansible --profile xccdf_org.ssgproject.content_profile_cis \
     --output cis-remediation.yml /usr/share/xml/scap/ssg/content/ssg-ubuntu2204-ds.xml
   ansible-playbook -i inventory cis-remediation.yml --check --diff --limit staging
   ```

   **Check:** The change is in version control, reviewed, and a dry run shows only intended differences.

6. **Test in a lab or staging copy.** Apply, reboot, then exercise the role: log in through every supported path, run the application's health checks, backups, monitoring agents and deployment pipeline.

   **Check:** Access, application, backup and monitoring all work after a reboot with the baseline applied.

7. **Roll out in rings, with a way back.** One host, then a canary group, then the rest, pausing between rings to watch authentication failures, service errors and help-desk tickets. Before changing SSH, RDP or firewall rules keep an existing session open, validate the configuration, and open a new session before closing the old one. Prefer audit or log-only mode first where the platform has one.

   ```bash
   sudo sshd -t && sudo systemctl reload ssh      # validate before reload; unit is sshd on RHEL family
   sudo sshd -T | grep -Ei 'permitrootlogin|passwordauthentication'
   ```

   **Check:** Each ring ran clean for the agreed soak time, and the rollback (snapshot, previous policy version, console access) was tested on the first host.

8. **Re-audit and record.** Run the same audit, compare with step 3, and update the deviation register.

   **Check:** The score improved for the intended controls, and remaining failures all map to recorded deviations.

9. **Watch for drift.** Schedule the audit, let configuration management enforce on a timer, and alert when a hardened setting changes. Bake the baseline into golden images so new systems start compliant.

   **Check:** A scheduled job produces the audit report, and a deliberate test change is detected or reverted.

## Reference

### Platform baselines

Control tables with verification commands for Linux, Windows and cloud accounts are in [platform baselines](references/platform-baselines.md). Start with the controls that remove the most risk:

- **Linux:** key-only SSH without root login, default-deny inbound firewall, only required services enabled, SELinux or AppArmor enforcing, logs forwarded off-host.
- **Windows:** managed local admin passwords, SMBv1 and LLMNR off, firewall on for all profiles, attack-surface rules, script-block and process command-line logging.
- **Cloud accounts:** MFA and no access keys on the root identity, single sign-on for people, organisation-wide audit logging to a separate account, account-level public-access block, no management ports open to the internet.

### Changes that commonly break things

| Change | Typical breakage | Safe approach |
| :--- | :--- | :--- |
| Disable SSH passwords | Users or automation without keys locked out | Inventory keys first; keep console access |
| Default-deny firewall | Monitoring, backup or management traffic blocked | Log existing flows for a week, then allow-list |
| `noexec` on temporary mounts | Installers and some agents fail | Test package operations; set a temp directory override |
| Restrict NTLM or old TLS | Legacy applications and devices stop authenticating | Audit usage first, fix clients, then enforce |
| Attack-surface and application-control rules in block mode | Line-of-business macros and tools blocked | Audit mode, review events, add scoped exceptions |
| SELinux or AppArmor to enforcing | Services denied file or port access | Permissive with logging, fix policy, then enforce |
| Strict password and lockout policy | Service accounts lock out | Move services to managed identities first |
| Organisation policy denies | Pipelines and existing resources fail | Dry-run or audit mode; exempt by tag with expiry |

### Deviation register entry

```markdown
| Control | System group | Decision | Reason | Compensating control | Owner | Review date |
| CIS 5.2.x PasswordAuthentication no | legacy-sftp | Deviate | Partner cannot use keys until Q3 | Source address allow-list, fail2ban, alerting | A. Owner | 2026-06-30 |
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Apply a full benchmark script to production in one go | Audit, triage, test, ring rollout | Benchmarks assume nothing about your workloads |
| Change SSH, RDP or firewall with one session and no console | Keep a session open; test a new one; have console access | The classic self-inflicted lockout |
| Chase a 100 percent score | Record justified deviations with compensating controls | Some controls cost more than they protect here |
| Harden by hand on each host | Baseline as code plus golden images | Hand changes drift and cannot be audited |
| Enforce new blocking controls immediately | Audit or log-only mode first | You learn what breaks without breaking it |
| Harden once and move on | Scheduled audit and drift alerts | Settings regress with every change and upgrade |
| Leave deviations undocumented | Deviation register with owner and review date | Unexplained failures look like negligence in an audit |
| Use the root or break-glass identity for daily work | Named, least-privilege roles through single sign-on | Root activity cannot be scoped or attributed |
| Harden a host you suspect is compromised | Preserve evidence and run incident response first | Changes destroy evidence and do not remove the intruder |

## Verification checklist

- [ ] Benchmark, version and profile recorded per system class.
- [ ] Baseline audit report saved before any change.
- [ ] Every failed control triaged; deviations recorded with reason, compensating control and owner.
- [ ] Baseline expressed as reviewed code; dry run clean.
- [ ] Tested in staging through reboot, access, application, backup and monitoring.
- [ ] Production changes approved by the user; second access path confirmed before remote-access changes.
- [ ] Ring rollout completed with soak time; rollback tested.
- [ ] Re-audit shows intended improvement.
- [ ] Scheduled audit and drift detection in place; golden image updated.

## Related

- Agents: `security-guard` (control review), `cloud-devops-engineer` (rollout and policy as code), `compliance-auditor` (evidence and deviations).
- Knowledge: `vulnerability-management`, `cloud-security-posture`, `linux-admin`, `ansible`, `terraform-iac`, `powershell-scripting`, `gcp-iam`, `aws-essentials`, `azure-essentials`, `container-security`, `secrets-management`, `security-incident-response`.
