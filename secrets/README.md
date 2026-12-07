# Local secrets (not committed)

This folder is meant for local-only secrets required to run tests (SSH keys, local overrides, etc.).

- Everything under `secrets/` is ignored by git.
- Do NOT store secrets in `.env` as multi-line values.

## SSH key for MySQL tunnel

Place your private key here:

- `secrets/ssh/openssh3.pem`

And keep `.env` pointing to it:

- `MYSQL_SSH_KEY_PATH=secrets/ssh/openssh3.pem`

### Windows permissions (recommended)

Restrict the key file to your user (run PowerShell as your user):

- `icacls secrets\ssh\openssh3.pem /inheritance:r`
- `icacls secrets\ssh\openssh3.pem /grant:r "$env:USERNAME:(R)"`

(Adjust if you need write permissions.)
