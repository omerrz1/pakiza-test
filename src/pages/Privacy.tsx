import { LegalPage } from '../components/LegalPage';

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="June 2026"
      intro="Pakiza is built for people who are serious about marriage, and your privacy matters to us at every step. This policy explains what we collect, why we collect it, and the choices you have."
      sections={[
        {
          heading: 'Information we collect',
          body: [
            'We collect the details you add to your profile, such as your name, age, location, photos, and the values, family and lifestyle preferences you choose to share. We also collect your contact details for verification, and information about how you use the app.',
          ],
        },
        {
          heading: 'How we use your information',
          body: [
            'We use your information to create your profile, to suggest compatible introductions, to verify members, to keep the community safe, and to provide support. We do not sell your personal data.',
          ],
        },
        {
          heading: 'How your information is shared',
          body: [
            'Your profile is shown to other members in line with your visibility settings. We share data with trusted service providers who help us run Pakiza, and with authorities only where the law requires it.',
          ],
        },
        {
          heading: 'Your choices and rights',
          body: [
            'You can edit or hide profile details, control who sees your information, request a copy of your data, and delete your account at any time. Where the law gives you additional rights over your data, we will honour them.',
          ],
        },
        {
          heading: 'How long we keep your data',
          body: [
            'We keep your information for as long as your account is active. When you delete your account, your personal data is permanently erased, subject to any obligations we have under the law.',
          ],
        },
        {
          heading: 'Keeping your data secure',
          body: [
            'We use technical and organisational measures to protect your data, including encryption in transit and careful access controls. No service can promise perfect security, but we treat your trust seriously.',
          ],
        },
        {
          heading: 'Contact us',
          body: ['If you have any questions about your privacy, please write to privacy@pakiza.app.'],
        },
      ]}
    />
  );
}
