// ===========================
// App Configuration
// ===========================
// Admin allowlist for the Firebase Auth email/password admin sign-in.
//
// - Use lowercase email addresses that exist as Email/Password users in
//   Firebase Authentication.
// - Leave this array empty to disable admin access (fail closed). No admin
//   email is committed to this repository.
// - The same admin email(s) (or an `admin: true` custom claim) must also be
//   configured in firestore.rules for admin writes to be accepted.
window.CARE_PODS_CONFIG = {
    adminEmails: []
};
