# Platform Baselines

Priority controls per platform with a command to verify each. Use the published benchmark for the exact OS or provider version as the authority; this is the order to work in, not a replacement for it. All verification commands are read-only.

## Linux priorities

| Area | Baseline | Verify |
| :--- | :--- | :--- |
| SSH | Keys only, no root login, limited users or groups | `sshd -T` |
| Privilege | Named accounts with `sudo`, no shared root password, sudo logged | `sudo -l -U USER` |
| Services and ports | Only what the role needs | `systemctl list-unit-files --state=enabled`, `ss -tulpn` |
| Firewall | Default deny inbound, explicit allows | `nft list ruleset`, `ufw status verbose` or `firewall-cmd --list-all` |
| Updates | Automatic security updates or a patch schedule | Package manager history |
| Mandatory access control | SELinux enforcing or AppArmor profiles loaded | `getenforce`, `aa-status` |
| Kernel and network settings | Address-space randomisation on, redirects and source routing off, reverse-path filtering on | `sysctl -a` against the benchmark |
| Filesystems | `nodev`, `nosuid`, `noexec` on temporary mounts; sane permissions on sensitive files | `findmnt`, `stat` |
| Logging and time | auditd rules, logs forwarded off-host, time sync | `auditctl -l`, `chronyc tracking` |

## Windows priorities

| Area | Baseline | Verify |
| :--- | :--- | :--- |
| Local admin | Unique managed passwords (Windows LAPS), no shared local admin | LAPS policy applied |
| Legacy protocols | SMBv1 off; LLMNR and NetBIOS name resolution off; NTLM restricted | `Get-SmbServerConfiguration` |
| Credential protection | LSA protection and Credential Guard where supported | Policy and Device Guard status |
| Firewall | On for all profiles, default block inbound | `Get-NetFirewallProfile` |
| Attack surface reduction | Defender rules in audit, then block | `Get-MpPreference` |
| Application control | WDAC or AppLocker, audit mode first | Policy events |
| Logging | Advanced audit policy, PowerShell script-block logging, command line in process events | `auditpol /get /category:*` |
| Disk and remote access | BitLocker on; RDP with network-level authentication and restricted groups | `Get-BitLockerVolume` |

## Cloud account priorities

| Area | Baseline | Verify |
| :--- | :--- | :--- |
| Root or break-glass identity | MFA, no access keys, used only for emergencies, alert on use | `aws iam get-account-summary` |
| Human access | Single sign-on with MFA; no long-lived user keys | `aws iam generate-credential-report` then `get-credential-report` |
| Workload identity | Roles and federation, not stored keys | Key inventory is empty or justified |
| Guardrails | Organisation-level policies that deny risky actions | Policy list at the organisation root |
| Audit logging | All regions, all accounts, delivered to a separate log account, immutable | `aws cloudtrail describe-trails`, `gcloud logging sinks list` |
| Storage exposure | Account-wide public-access block; uniform access control | `aws s3control get-public-access-block --account-id ID` |
| Network | No management ports open to the internet; default networks removed | Firewall and security-group review |
| Detection services | Provider threat detection and posture scanning enabled | Service status per account |
