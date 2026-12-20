# Security

Security rules for this repository. Marked blocks are maintained by Harness remediation. Text outside those blocks is left as written.


<!-- harness-remediation:sec-db-credentials-from-env -->
### sec-db-credentials-from-env — Load database credentials from the environment

Database passwords and connection URLs come from required environment variables with no default or placeholder credential in code or compose files. Resolve them lazily at first use so the app fails closed at runtime without breaking the build.
<!-- /harness-remediation -->
