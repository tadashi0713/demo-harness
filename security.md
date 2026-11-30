# Security

Security rules for this repository. Marked blocks are maintained by Harness remediation. Text outside those blocks is left as written.


<!-- harness-remediation:sec-no-default-db-password -->
### sec-no-default-db-password — No default database password

The database password is never given a fallback in code or compose files. Config reads DATABASE_URL or builds it from POSTGRES_* env vars, and compose requires POSTGRES_PASSWORD, so supply it from a secret and rotate any value that was committed.
<!-- /harness-remediation -->
