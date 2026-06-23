import { LegalPage } from '../components/LegalPage';

export default function Community() {
  return (
    <LegalPage
      eyebrow="Community"
      title="Community guidelines"
      updated="June 2026"
      intro="Pakiza is a respectful space for people who are serious about marriage. These guidelines keep it that way for everyone."
      sections={[
        {
          heading: 'Be sincere',
          body: [
            'Join with honest intentions and an accurate profile. Pakiza is for people seeking marriage, not casual dating.',
          ],
        },
        {
          heading: 'Be respectful',
          body: [
            'Treat every member, and their family, with courtesy. Disrespect, harassment and pressure of any kind have no place here.',
          ],
        },
        {
          heading: 'Be honest',
          body: [
            'Use your own photos and real details. Impersonation and misleading profiles are not allowed and will be removed.',
          ],
        },
        {
          heading: 'Protect privacy',
          body: [
            'Do not share another member’s private information, photos or conversations without their consent.',
          ],
        },
        {
          heading: 'Keep it safe',
          body: [
            'No unlawful, harmful or explicit content. If something concerns you, report it and our team will review it.',
          ],
        },
        {
          heading: 'Respect families and culture',
          body: [
            'Many members involve a guardian or family in their search. Honour each person’s traditions, values and boundaries.',
          ],
        },
        {
          heading: 'Reporting',
          body: [
            'Use the Report option in the app, or write to support@pakiza.app. We review every report and act where needed.',
          ],
        },
      ]}
    />
  );
}
