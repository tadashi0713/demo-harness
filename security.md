# Security

Security rules for this repository. Marked blocks are maintained by Harness remediation. Text outside those blocks is left as written.


<!-- harness-remediation:sec-next-public-no-secrets -->
### sec-next-public-no-secrets — Keep secrets out of NEXT_PUBLIC variables

Browser-side settings live in src/lib/config.ts and come from NEXT_PUBLIC_ variables, which are bundled into client JS. Only put non-sensitive values there; credentials and tokens must stay server-side or come from the login response at runtime.
<!-- /harness-remediation -->
